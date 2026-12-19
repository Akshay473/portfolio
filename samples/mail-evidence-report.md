# Mail evidence report

- File: `suspicious-invoice.eml`
- File SHA-256: `0325ee618e265b7d29b39b0cd57b36871364bcd1d90eaf27ef416329035c662e`
- Result: **12 indicators found**

## Headers

- From: PayPal Service <service@paypal-secure-check.example>
- To: accounts@example.org
- Reply-To: recovery@mail-relay.example
- Return-Path: <bounce@mail-relay.example>
- Subject: Urgent: your account will be limited within 24 hours
- Date: Sat, 19 Dec 2026 13:37:50 -0000
- Message-ID: <20261219120000.7f3a@paypal-secure-check.example>
- SPF / DKIM / DMARC (as written in the headers): spf=fail, dkim=none, dmarc=fail

## Received chain (0 hops, newest first)

(none)

## Links (3)

- http://193.51.12.7/login  <- link goes to a raw IP address; link is not HTTPS
- http://paypal.com.secure-login.example/verify (shown as "paypal.com/verify-account")  <- link is not HTTPS; visible text shows paypal.com but link goes to paypal.com.secure-login.example
- http://193.51.12.7/collect (form action)  <- link goes to a raw IP address; link is not HTTPS

## Attachments (1)

- invoice.pdf (application/x-msdownload), 42 bytes, SHA-256 `499174b849183eab4f5798273fbc9f65f0cc9b441e6ccac2ed98e5c2a31bdd88`  <- declared as application/x-msdownload but named .pdf

## Indicators

- Reply-To domain (mail-relay.example) differs from From domain (paypal-secure-check.example)
- Return-Path domain (mail-relay.example) differs from From domain (paypal-secure-check.example)
- SPF result in headers is 'fail'
- DMARC result in headers is 'fail'
- attachment invoice.pdf: declared as application/x-msdownload but named .pdf
- link http://193.51.12.7/login: link goes to a raw IP address
- link http://193.51.12.7/login: link is not HTTPS
- link http://paypal.com.secure-login.example/verify: link is not HTTPS
- link http://paypal.com.secure-login.example/verify: visible text shows paypal.com but link goes to paypal.com.secure-login.example
- link http://193.51.12.7/collect: link goes to a raw IP address
- link http://193.51.12.7/collect: link is not HTTPS
- urgent or pressure wording: urgent, within 24 hours, verify your account, unusual activity

Notes: this is an offline triage aid. Indicators are reasons to look closer, not proof. A mail with no indicators can still be malicious. Header results are only as trustworthy as the server that wrote them. No link was opened and no attachment was run.
