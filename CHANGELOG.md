# Changelog

## v1.0.0 (2026-12-18)
- First release.
- Listens to the Mailchimp for WordPress `subscribed` form event and pushes one `mc4wp_form_submit` event with form_id, form_name and page_path.
- Uses the plugin's early listener queue, so it works when GTM loads first.
- Run-once guard, junk object check, 3-second double-fire guard. Errors and unsubscribe forms are skipped.
