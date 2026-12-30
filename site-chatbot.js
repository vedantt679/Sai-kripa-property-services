(function () {
  const contexts = {
    admin: {
      title: 'Sai Krapa Admin Help',
      intro: 'I can help you find your way around the Sai Krapa admin dashboard. Please do not share passwords or private customer details in chat.',
      prompts: ['Dashboard help', 'Google Sheet', 'Login help']
    },
    billing: {
      title: 'Sai Krapa Billing Help',
      intro: 'I can explain how to use this invoice page. It creates a printable bill, but does not take payments.',
      prompts: ['Create an invoice', 'Tax and discount', 'Save as PDF']
    },
    kitchen: {
      title: 'Sai Krapa Foods Assistant',
      intro: 'Ask about the menu or monthly tiffin plans. Tiffin availability and pricing are confirmed by the team.',
      prompts: ['Menu and prices', 'Monthly tiffin', 'How to enquire']
    },
    capital: {
      title: 'Money Well Capital Assistant',
      intro: 'I can explain the enquiry process and funding topics. Sai Krapa connects enquiries with independent third-party lenders; it does not approve or issue loans.',
      prompts: ['Working capital', 'How it works', 'Rates and eligibility']
    }
  };

  const contextName = document.body.dataset.skChat;
  const config = contexts[contextName];
  if (!config || document.getElementById('skChatBtn')) return;

  const launcher = document.createElement('button');
  launcher.id = 'skAssistantLauncher';
  launcher.type = 'button';
  launcher.setAttribute('aria-label', 'Open Sai Krapa chat assistant');
  launcher.setAttribute('aria-expanded', 'false');
  launcher.textContent = '💬';

  const panel = document.createElement('section');
  panel.id = 'skAssistantPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', config.title);
  panel.setAttribute('aria-modal', 'false');
  panel.innerHTML = `
    <header class="sk-assistant-header">
      <div><strong>${config.title}</strong><span>Page-specific help</span></div>
      <button class="sk-assistant-close" type="button" aria-label="Close chat">×</button>
    </header>
    <div class="sk-assistant-messages" role="log" aria-live="polite"></div>
    <div class="sk-assistant-quick" aria-label="Suggested questions"></div>
    <form class="sk-assistant-form">
      <input type="text" maxlength="300" autocomplete="off" aria-label="Your message" placeholder="Type a question...">
      <button type="submit" aria-label="Send message">➤</button>
    </form>`;
  document.body.append(launcher, panel);

  const messages = panel.querySelector('.sk-assistant-messages');
  const quick = panel.querySelector('.sk-assistant-quick');
  const input = panel.querySelector('.sk-assistant-form input');
  const form = panel.querySelector('.sk-assistant-form');
  const closeButton = panel.querySelector('.sk-assistant-close');

  function addMessage(text, sender, link) {
    const message = document.createElement('div');
    message.className = `sk-assistant-message ${sender}`;
    message.textContent = text;
    if (link) {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.textContent = link.label;
      message.append(document.createElement('br'), anchor);
    }
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function addSuggestions() {
    quick.replaceChildren();
    config.prompts.forEach(prompt => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = prompt;
      button.addEventListener('click', () => handleQuestion(prompt));
      quick.append(button);
    });
  }

  function contactReply() {
    return {
      text: 'You can email the Sai Krapa team for help.',
      link: { href: 'mailto:contact@saikrapa.in', label: 'contact@saikrapa.in' }
    };
  }

  function getReply(question) {
    const text = question.toLowerCase();
    if (/\b(email|contact|human|team|support)\b/.test(text)) return contactReply();

    if (contextName === 'admin') {
      if (/password|login|account|sign in/.test(text)) {
        return { text: 'Use your authorized admin credentials on the dashboard. This chat cannot access or reset accounts. Never share a password or verification code here.' };
      }
      if (/sheet|spreadsheet|enquir|order/.test(text)) {
        return { text: 'The dashboard links to the Google Sheet used for enquiries and orders. Open it from the Dashboard tab after signing in.', link: { href: 'https://docs.google.com/spreadsheets/d/1QspBKnUDYvLIlLZyK6yt6fGuJYodVrgI0nvsUfIaIJo/edit', label: 'Open enquiries and orders sheet' } };
      }
      return { text: 'The admin dashboard includes sections for enquiries, orders, services, customers, reports, and site settings. Sign in to view the tools available to you.' };
    }

    if (contextName === 'billing') {
      if (/tax|gst|discount|total|amount/.test(text)) {
        return { text: 'Add invoice items and quantities to calculate the subtotal. The tax percentage and discount are editable. Confirm the correct tax treatment and rate for your business before issuing a bill.' };
      }
      if (/print|pdf|save/.test(text)) {
        return { text: 'Use “Save invoice draft” to keep a copy in this browser on this device. For a printable copy, select “Print / Save as PDF” and choose “Save as PDF” in the browser print dialog.' };
      }
      if (/pay|payment|paid|checkout/.test(text)) {
        return { text: 'This page prepares and prints an invoice only. It does not collect payment or save invoices to an online account.' };
      }
      return { text: 'Enter seller and customer details, then add line items with a quantity and rate. Totals update automatically. Save drafts in this browser or use “Print / Save as PDF” when the invoice is ready.' };
    }

    if (contextName === 'kitchen') {
      if (/tiffin|monthly|subscription/.test(text)) {
        return { text: 'Monthly plans include lunch, lunch and dinner, or an office/family plan. Pricing and service availability are confirmed by the team. Use the tiffin enquiry form to request a call back.', link: { href: '#tiffin-enquiry', label: 'Open tiffin enquiry form' } };
      }
      if (/price|menu|meal|food|thali|bowl/.test(text)) {
        return { text: 'The menu currently lists Classic Thali (₹149), Healthy Bowl (₹189), and Family Feast (₹599). Use the + buttons to add items to your cart, then send an order enquiry. The kitchen will confirm availability and delivery; no online payment is collected.' };
      }
      if (/order|delivery|deliver|payment|pay/.test(text)) {
        return { text: 'Add menu items to your cart, then send an order enquiry with your name, mobile number, and delivery area. The kitchen will confirm availability and delivery details. No online payment is collected. For monthly tiffin, use the tiffin enquiry form.', link: { href: '#menu', label: 'Browse the menu' } };
      }
      return { text: 'I can help with menu items, monthly tiffin plans, and how to contact the team. Choose a suggestion below or ask a question.' };
    }

    if (contextName === 'capital') {
      if (/rate|interest|eligib|approval|approve|guarantee|qualify/.test(text)) {
        return { text: 'Sai Krapa connects enquiries with independent third-party lenders. The lender decides eligibility, rates, fees, and approval after its own assessment; no approval or specific terms are guaranteed.' };
      }
      if (/working capital|business loan|funding|loan|expan|equipment|asset/.test(text)) {
        return { text: 'You can enquire about working capital, business expansion, or equipment and asset finance. Sai Krapa can discuss connecting you with independent lenders; the lender sets its own terms.', link: { href: '#enquiry', label: 'Submit a funding enquiry' } };
      }
      if (/how|process|step|apply|application/.test(text)) {
        return { text: 'Start with the short enquiry form. The team may follow up and discuss a lender connection. Any formal application and decision are handled by the lender; submitting this form does not guarantee an offer.', link: { href: '#enquiry', label: 'Open enquiry form' } };
      }
      return { text: 'Ask about business funding enquiries, the lender connection process, or what to expect. Please do not share PAN, Aadhaar, bank details, passwords, or documents in this chat.' };
    }

    return { text: config.intro };
  }

  function handleQuestion(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    addMessage(trimmed, 'user');
    const reply = getReply(trimmed);
    addMessage(reply.text, 'bot', reply.link);
    addSuggestions();
  }

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    launcher.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!messages.childElementCount) {
        addMessage(config.intro, 'bot');
        addSuggestions();
      }
      input.focus();
    } else {
      launcher.focus();
    }
  }

  launcher.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  closeButton.addEventListener('click', () => setOpen(false));
  form.addEventListener('submit', event => {
    event.preventDefault();
    handleQuestion(input.value);
    input.value = '';
    input.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
  });
})();
