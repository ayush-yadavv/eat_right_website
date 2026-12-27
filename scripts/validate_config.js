#!/usr/bin/env node
/**
 * Build-time configuration validation for eat_right_website (Next.js).
 *
 * This script runs during Docker build to fail fast if critical configuration
 * keys are missing from the .env file. It validates essential configuration
 * structure before the application starts.
 *
 * Exit codes:
 *     0 - All validations passed
 *     1 - Critical configuration missing or invalid
 *
 * Usage:
 *     node scripts/validate_config.js [--build-time] [--build-env=<env>]
 *
 *     --build-time: Validate keys in .env file (used during Docker build)
 *     --build-env: Override APP_ENV for build-time validation (prod, stage, local)
 */

import fs from 'fs';
import path from 'path';

function validateEnvVar(name, value, required = true) {
    const errors = [];
    if (value === undefined || value === null || value === '') {
        if (required) {
            errors.push(`Missing required environment variable: ${name}`);
        }
    } else if (name === 'RESEND_API_KEY' && value) {
        // Validate Resend API key format
        if (!value.startsWith('re_')) {
            errors.push(`Invalid ${name}: Expected Resend API key starting with 're_'. Got: ${value.substring(0, 10)}...`);
        }
    } else if (name === 'RESEND_FROM_EMAIL' && value) {
        // Basic email format validation
        if (!value.includes('@') || !value.includes('.')) {
            errors.push(`Invalid ${name}: Expected valid email format. Got: ${value}`);
        }
    } else if (name === 'WAITLIST_RECIPIENT_EMAIL' && value) {
        // Basic email format validation
        if (!value.includes('@') || !value.includes('.')) {
            errors.push(`Invalid ${name}: Expected valid email format. Got: ${value}`);
        }
    } else if (name === 'NEXT_PUBLIC_GA_MEASUREMENT_ID' && value) {
        // GA Measurement ID format: G-XXXXXXXXXX
        if (!value.startsWith('G-')) {
            errors.push(`Invalid ${name}: Expected Google Analytics Measurement ID starting with 'G-'. Got: ${value}`);
        }
    } else if (name === 'NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN' && value) {
        // App Store Connect provider token - alphanumeric
        if (value.length < 10) {
            errors.push(`Invalid ${name}: Provider token too short. Got: ${value}`);
        }
    }
    return errors;
}

function parseEnvFile(envFile) {
    const result = {};
    if (!fs.existsSync(envFile)) {
        return result;
    }

    const content = fs.readFileSync(envFile, 'utf8');
    for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) {
            continue;
        }
        if (trimmed.includes('=')) {
            const [key, ...valueParts] = trimmed.split('=');
            let value = valueParts.join('=').trim();
            // Remove surrounding quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            }
            result[key.trim()] = value;
        }
    }
    return result;
}

function validateConfig(buildTime = false, buildEnv = null) {
    const errors = [];
    const warnings = [];

    // Determine the environment
    const inferredVercelEnv = process.env.VERCEL_ENV === 'preview' ? 'stage' : null;
    const appEnv = buildEnv || process.env.APP_ENV || inferredVercelEnv || 'prod';
    const effectiveEnv = buildTime ? (buildEnv || appEnv) : appEnv;

    // Critical variables - required for the app to function
    const criticalVars = [
        { name: 'RESEND_API_KEY', required: true },
        { name: 'RESEND_FROM_EMAIL', required: true },
        { name: 'WAITLIST_RECIPIENT_EMAIL', required: true },
    ];

    // Optional variables - warn if missing but don't fail build
    const optionalVars = [
        { name: 'NEXT_PUBLIC_GA_MEASUREMENT_ID', required: false },
        { name: 'NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN', required: false },
    ];

    const hasProcessEnvConfig = Boolean(
        process.env.RESEND_API_KEY ||
        process.env.RESEND_FROM_EMAIL ||
        process.env.WAITLIST_RECIPIENT_EMAIL
    );
    const isRemoteCI = Boolean(
        process.env.VERCEL ||
        process.env.CI ||
        process.env.AMPLIFY_APP_NAME ||
        process.env.AWS_EXECUTION_ENV ||
        hasProcessEnvConfig
    );
    let envVars = {};

    if (buildTime) {
        // Build-time: Prefer .env.<env> when present (Docker/local); on Vercel/CI fall back to process.env
        const envFile = path.join(process.cwd(), `.env.${effectiveEnv}`);
        if (fs.existsSync(envFile)) {
            envVars = { ...parseEnvFile(envFile), ...process.env };
        } else if (isRemoteCI) {
            warnings.push(`INFO: .env.${effectiveEnv} not found; validating process.env in CI/Vercel environment.`);
            envVars = process.env;
        } else {
            errors.push(`Missing .env file: ${envFile}`);
            return { success: false, errors, warnings };
        }
    } else {
        // Runtime: Load from process.env (Next.js loads .env automatically)
        envVars = process.env;
    }

    // Validate critical variables
    for (const { name, required } of criticalVars) {
        const value = envVars[name];
        const errs = validateEnvVar(name, value, required);
        if (buildTime && isRemoteCI && (!value || value === '')) {
            warnings.push(...errs.map(e => `WARNING (Vercel/CI): ${e} (waitlist route will return 503 until set)`));
        } else {
            errors.push(...errs);
        }
    }

    // Validate optional variables (warnings only)
    for (const { name, required } of optionalVars) {
        const value = envVars[name];
        const errs = validateEnvVar(name, value, required);
        if (errs.length > 0) {
            warnings.push(...errs.map(e => `WARNING: ${e}`));
        }
    }

    // Cross-variable validations (only at runtime when we have actual values)
    if (!buildTime) {
        // Additional runtime checks could go here
    }

    return {
        success: errors.length === 0,
        errors,
        warnings
    };
}

function main() {
    const args = process.argv.slice(2);
    const buildTime = args.includes('--build-time');
    const buildEnvArg = args.find(arg => arg.startsWith('--build-env='));
    const buildEnv = buildEnvArg ? buildEnvArg.split('=')[1] : null;

    console.log('='.repeat(60));
    const mode = buildTime ? 'BUILD-TIME' : 'RUNTIME';
    console.log(`${mode} Configuration Validation`);
    console.log('='.repeat(60));
    const inferredVercelEnv = process.env.VERCEL_ENV === 'preview' ? 'stage' : null;
    const env = buildEnv || process.env.APP_ENV || inferredVercelEnv || 'prod';
    console.log(`APP_ENV: ${env}`);
    console.log('');

    const { errors, warnings } = validateConfig(buildTime, buildEnv);

    if (warnings.length > 0) {
        for (const warning of warnings) {
            console.warn(warning);
        }
        console.log('');
    }

    if (errors.length > 0) {
        console.error('❌ CONFIGURATION VALIDATION FAILED');
        console.error('-'.repeat(60));
        for (const error of errors) {
            console.error(`  - ${error}`);
        }
        console.error('-'.repeat(60));
        console.error('Fix the above issues and rebuild.');
        process.exit(1);
    }

    console.log('✅ All critical configuration validations passed');
    console.log('='.repeat(60));
    process.exit(0);
}

main();