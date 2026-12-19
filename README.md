# Log Secret Redactor — guard-skip exec-rebuild

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/jhonkarl436-max/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/jhonkarl436-max/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

This utility implements an ultra-fast log secret redactor utilizing a guard-skip plus exec-rebuild strategy on UTF-8 text. It performs three sequential transformation passes: first replacing matching API tokens with `[KEY]` if the guard character `_` is present, second replacing email addresses with `[EMAIL]` if `@` is present, and third replacing payment card numbers with `[CARD]` if numeric digits are detected. Each pass uses cheap `String.includes` guards to skip regex execution entirely when no matching characters exist, minimizing CPU overhead while preserving exact byte-for-byte fidelity for all non-matching characters.
