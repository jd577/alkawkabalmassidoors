/**
 * Contact form validation and transparent WhatsApp / email hand-off.
 * The form never claims that a message was received by the business.
 */
(function () {
  'use strict';

  var catalogue = window.DOOR_CATALOGUE;
  if (!catalogue) {
    return;
  }

  var form = document.getElementById('inquiry-form');
  if (!form) {
    return;
  }

  var BUSINESS_EMAIL = 'shahryarrafaqat87@gmail.com';
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MAX_MESSAGE_LENGTH = 1200;

  var fields = {
    name: document.getElementById('full-name'),
    email: document.getElementById('email-address'),
    phone: document.getElementById('phone-number'),
    category: document.getElementById('door-category'),
    message: document.getElementById('message')
  };

  var errorElements = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    phone: document.getElementById('error-phone'),
    category: document.getElementById('error-category'),
    message: document.getElementById('error-message')
  };

  var summary = document.getElementById('form-summary');
  var resultPanel = document.getElementById('inquiry-result');
  var resultPreview = document.getElementById('inquiry-preview');
  var resultStatus = document.getElementById('result-status');
  var whatsappButton = document.getElementById('send-whatsapp');
  var emailButton = document.getElementById('send-email');
  var copyButton = document.getElementById('copy-message');
  var clearButton = document.getElementById('clear-form');
  var counter = document.getElementById('message-counter');

  /* Populate the category dropdown from the single shared catalogue. */
  catalogue.products.forEach(function (product) {
    var option = document.createElement('option');
    option.value = product.name;
    option.textContent = product.name;
    fields.category.appendChild(option);
  });

  function setError(fieldName, message) {
    var field = fields[fieldName];
    var error = errorElements[fieldName];
    if (error) {
      error.textContent = message || '';
    }
    if (field) {
      if (message) {
        field.setAttribute('aria-invalid', 'true');
      } else {
        field.removeAttribute('aria-invalid');
      }
    }
  }

  function validate() {
    var errors = {};

    var name = fields.name.value.trim();
    var email = fields.email.value.trim();
    var phone = fields.phone.value.trim();
    var category = fields.category.value;
    var message = fields.message.value.trim();

    if (!name) {
      errors.name = 'Please enter your full name.';
    }
    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!phone) {
      errors.phone = 'Please enter your phone number.';
    }
    if (!category) {
      errors.category = 'Please choose a door category.';
    }
    if (!message) {
      errors.message = 'Please enter your message.';
    } else if (message.length > MAX_MESSAGE_LENGTH) {
      errors.message = 'Please keep your message under ' + MAX_MESSAGE_LENGTH + ' characters.';
    }

    Object.keys(errorElements).forEach(function (key) {
      setError(key, errors[key]);
    });

    var errorCount = Object.keys(errors).length;
    if (errorCount) {
      summary.textContent = 'Please correct ' + errorCount + (errorCount === 1 ? ' field' : ' fields') + ' before preparing your inquiry.';
      summary.classList.add('is-visible', 'is-error');
      var firstInvalid = fields[Object.keys(errors)[0]];
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return null;
    }

    summary.textContent = 'All required fields are complete. Your inquiry is ready to send.';
    summary.classList.add('is-visible');
    summary.classList.remove('is-error');

    return {
      name: name,
      email: email,
      phone: phone,
      category: category,
      message: message
    };
  }

  function buildInquiryText(values) {
    return [
      'Hello, my name is ' + values.name + '.',
      'I would like to inquire about ' + values.category + '.',
      '',
      'Phone: ' + values.phone,
      'Email: ' + values.email,
      '',
      'Message:',
      values.message
    ].join('\n');
  }

  function showPreparedInquiry(values, inquiryText) {
    resultPanel.hidden = false;
    resultPreview.textContent = inquiryText;
    resultStatus.textContent = 'Your inquiry is ready. Open it in WhatsApp or your email app and press Send there. No message has been sent from this page yet.';

    whatsappButton.href = catalogue.buildWhatsAppUrl(inquiryText);

    var subject = 'Door inquiry - ' + values.category;
    emailButton.href = 'mailto:' + BUSINESS_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(inquiryText);

    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function updateCounter() {
    if (!counter) {
      return;
    }
    var length = fields.message.value.length;
    counter.textContent = length + ' / ' + MAX_MESSAGE_LENGTH;
    counter.classList.toggle('is-limit', length >= MAX_MESSAGE_LENGTH);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var values = validate();
    if (!values) {
      resultPanel.hidden = true;
      return;
    }
    showPreparedInquiry(values, buildInquiryText(values));
  });

  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener('input', function () {
      setError(key, '');
      if (key === 'message') {
        updateCounter();
      }
    });
    fields[key].addEventListener('change', function () {
      setError(key, '');
    });
  });

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var text = resultPreview.textContent;
      if (!text) {
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          resultStatus.textContent = 'Inquiry copied to your clipboard. Paste it into WhatsApp or an email to send it.';
        }).catch(function () {
          resultStatus.textContent = 'Copying was blocked by your browser. Select the text above and copy it manually.';
        });
      } else {
        var helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand('copy');
          resultStatus.textContent = 'Inquiry copied to your clipboard. Paste it into WhatsApp or an email to send it.';
        } catch (error) {
          resultStatus.textContent = 'Copying was blocked by your browser. Select the text above and copy it manually.';
        }
        document.body.removeChild(helper);
      }
    });
  }

  if (clearButton) {
    clearButton.addEventListener('click', function () {
      form.reset();
      Object.keys(errorElements).forEach(function (key) {
        setError(key, '');
      });
      summary.textContent = '';
      summary.classList.remove('is-visible', 'is-error');
      resultPanel.hidden = true;
      resultStatus.textContent = '';
      resultPreview.textContent = '';
      updateCounter();
      fields.name.focus();
    });
  }

  updateCounter();
})();
