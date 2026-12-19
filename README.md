# Mailchimp for WP Form GTM Event Listener

**Free Google Tag Manager listener that pushes one `mc4wp_form_submit` event to the dataLayer when someone signs up through a Mailchimp for WordPress (MC4WP) form.**

![Mailchimp for WP Form GTM Event Listener](docs/banner.png)

Full guide, videos and the advanced version: **https://mdniamul.com/gtm-event-listeners/mailchimp-for-wp-gtm-listener/**

Use it for Mailchimp for WP form tracking in GA4, Google Ads conversions and Meta Pixel leads. It uses the plugin's own JavaScript form events (`mc4wp.forms.on('subscribed')`), so it only fires after a real sign-up that Mailchimp accepted. Errors and unsubscribe forms are skipped. It works with the free plugin (page reload after submit) and with MC4WP Premium AJAX forms.

## What it pushes

```js
window.dataLayer.push({
  event: 'mc4wp_form_submit',
  form_id: '12',                 // Mailchimp for WP form ID
  form_name: 'Newsletter sign-up',
  page_path: '/join/'
});
```

## Built-in safety checks

- Runs once even if the code is added twice.
- Works even when GTM loads before the plugin script (it uses the same early queue the plugin prints in the page head).
- Fires on `subscribed` only: no push on errors, failed sign-ups or unsubscribe forms.
- The same form is not pushed twice within 3 seconds.
- Ignores empty or broken form objects.

## Install (6 steps)

1. Copy the code from `mailchimp-for-wp-gtm-listener.html`.
2. In GTM go to Tags → New → Custom HTML and paste it.
3. Set the trigger to **All Pages** (the free plugin fires the event on the page that loads after the submit, so do not limit it to one page view of the form page).
4. Create a Custom Event trigger `CE - mc4wp_form_submit` with event name `mc4wp_form_submit`.
5. Add that trigger to your GA4 `sign_up` or `generate_lead` event, your Google Ads conversion and your Meta Lead tag.
6. Sign up with a test email in GTM Preview, check the event shows up once, then publish.

**Good to know:** if your form redirects to a thank-you page on success, the visitor leaves before the event fires, so track the thank-you page or turn off the redirect. A "delay JavaScript" or caching plugin that holds back the MC4WP scripts can stop the event. MC4WP sign-up checkboxes inside other forms (comments, WooCommerce, Contact Form 7) are integrations and do not fire these events.

## Files

| File | What it is |
|---|---|
| `mailchimp-for-wp-gtm-listener.html` | The listener, ready for a GTM Custom HTML tag |
| `mailchimp-for-wp-gtm-listener.js` | The same code without `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |
| `docs/banner.png` | Banner |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/mailchimp-for-wp-gtm-listener/#install-video
- What the advanced code collects: https://mdniamul.com/gtm-event-listeners/mailchimp-for-wp-gtm-listener/#advanced

## Advanced version

The advanced listener adds:

- Mailchimp audience IDs, interest group count and the agree to terms box
- Sign-up type (new or updated subscriber) and how the form was sent (page reload or AJAX)
- Email, phone, first and last name, company, address and birthday from the MC4WP merge fields, plus the names of your custom fields
- SHA-256 hashed email, phone, name, city, state, zip and country for Google Ads Enhanced Conversions and Meta CAPI
- UTM source, medium and campaign, plus ad click IDs (gclid, gbraid, wbraid, fbclid, ttclid, msclkid, li_fat_id and more)
- Marketing cookies (_ga, _gcl_au, _fbp, _fbc, _uetsid, _ttp, hubspotutk and more)
- IP address and location with 3 providers, device and browser details, landing page and referrers
- `event_id` for deduplication, plus client_id, session_id and external_id
- A backup that still catches the sign-up when GTM loads late, consent check, a PDF setup guide and a GTM import file with 102 ready Data Layer Variables

Price on request. Message me on [WhatsApp](https://wa.me/8801776485758), [book a call](https://calendly.com/mdniamul), or see the full [GTM event listener library](https://mdniamul.com/gtm-event-listeners/).

## Troubleshooting

- **No event:** the form is not made with Mailchimp for WP, GTM is not on the page that loads after the submit, or a script delay plugin holds back the MC4WP scripts.
- **No event but the contact is in Mailchimp:** the form redirects on success. Track the thank-you page instead.
- **Two events per sign-up:** an older listener is still published, or a tag also fires on the thank-you page.
- **See the raw data:** run this in the browser console on the form page, then sign up (AJAX forms):
  ```js
  mc4wp.forms.on('subscribed', function(form, data){ console.log('MC4WP subscribed', form.id, form.name, data); });
  ```
  With the free plugin, type `mc4wp_submitted_form` in the console after the page reloads to see what the plugin printed.

## About

Made by **MD Niamul**, Conversion Tracking and Server-Side Tracking Specialist (GA4, GTM, sGTM, Stape Partner). Website: [mdniamul.com](https://mdniamul.com)

This is an independent listener. It is not made by or connected to ibericode (the Mailchimp for WordPress plugin authors) or Intuit Mailchimp.

## License

MIT. See [LICENSE](LICENSE).
