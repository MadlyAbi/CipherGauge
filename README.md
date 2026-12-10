# CipherGauge — Password Strength Analyzer

`SECURITY TOOLING FOUNDATIONS / WEB APPLICATION`

An internship project built with Next.js, React and Tailwind CSS to illustrate password-strength feedback based on password length and character variety.

## Features described in the original project

- Real-time feedback as a password is entered.
- Checks for length, uppercase and lowercase letters, numbers and special characters.

## Local setup

```bash
git clone https://github.com/MadlyAbi/CipherGauge.git
cd CipherGauge
npm install
npm run dev
```

Open `http://localhost:3000`.

## Secure random generation

The generator uses Web Crypto (`crypto.getRandomValues`) and rejection sampling, produces 20-character random strings by default, and fails closed when secure randomness is unavailable. No password history is retained by this component.

## Tests

Run `node --test src/app/password.test.mjs` using Node.js 20 or newer. The tests cover output length and alphabet, invalid lengths, absence of secure randomness, and rejection sampling.

## Limitations

Character-composition checks are educational heuristics, not proof that a password is secure. They do not establish resistance to credential reuse, breached-password attacks or targeted guessing. Use fictional inputs, not actual passwords. Runtime behavior and dependency compatibility have not been independently tested in this documentation update.

**Author:** [Abinesh S.](https://github.com/MadlyAbi)
