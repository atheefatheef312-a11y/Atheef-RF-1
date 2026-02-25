// Default configuration
const defaultConfig = {
  event_title: 'Annual Tech Summit 2026',
  event_description: 'Join us for an extraordinary gathering of innovators, thought leaders, and tech enthusiasts. Experience cutting-edge workshops, inspiring keynotes, and unparalleled networking opportunities.',
  organizer_name: 'Tech Innovation Foundation',
  contact_email: 'events@techsummit.com',
  helpdesk_number: '+1 800 TECH HELP',
  primary_color: '#D4AF37',
  secondary_color: '#FFFEF9',
  text_color: '#2C2418',
  accent_color: '#B8960C',
  surface_color: '#FFFFFF',
  font_family: 'Playfair Display',
  font_size: 16
};

// Participants data storage
let participants = [
  { name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 234 567 8901', event: 'AI Workshop', mode: 'Online' }
];

// Config change handler
async function onConfigChange(config) {
  const title = document.getElementById('event-title');
  const description = document.getElementById('event-description');
  const organizer = document.getElementById('organizer-name');
  const footerEmail = document.getElementById('footer-email');
  const footerPhone = document.getElementById('footer-phone');
  
  if (title) title.textContent = config.event_title || defaultConfig.event_title;
  if (description) description.textContent = config.event_description || defaultConfig.event_description;
  if (organizer) organizer.textContent = config.organizer_name || defaultConfig.organizer_name;
  if (footerEmail) footerEmail.textContent = config.contact_email || defaultConfig.contact_email;
  if (footerPhone) footerPhone.textContent = config.helpdesk_number || defaultConfig.helpdesk_number;
  
  // Apply font changes
  const customFont = config.font_family || defaultConfig.font_family;
  document.querySelectorAll('.font-display, h1, h2, h3, legend').forEach(el => {
    el.style.fontFamily = `${customFont}, 'Playfair Display', serif`;
  });
  
  // Apply font size
  const baseSize = config.font_size || defaultConfig.font_size;
  document.body.style.fontSize = `${baseSize}px`;
}

// Map to capabilities
function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.secondary_color || defaultConfig.secondary_color,
        set: (value) => {
          config.secondary_color = value;
          window.elementSdk.setConfig({ secondary_color: value });
        }
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          window.elementSdk.setConfig({ surface_color: value });
        }
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          window.elementSdk.setConfig({ text_color: value });
        }
      },
      {
        get: () => config.primary_color || defaultConfig.primary_color,
        set: (value) => {
          config.primary_color = value;
          window.elementSdk.setConfig({ primary_color: value });
        }
      },
      {
        get: () => config.accent_color || defaultConfig.accent_color,
        set: (value) => {
          config.accent_color = value;
          window.elementSdk.setConfig({ accent_color: value });
        }
      }
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || defaultConfig.font_family,
      set: (value) => {
        config.font_family = value;
        window.elementSdk.setConfig({ font_family: value });
      }
    },
    fontSizeable: {
      get: () => config.font_size || defaultConfig.font_size,
      set: (value) => {
        config.font_size = value;
        window.elementSdk.setConfig({ font_size: value });
      }
    }
  };
}

// Map to edit panel values
function mapToEditPanelValues(config) {
  return new Map([
    ['event_title', config.event_title || defaultConfig.event_title],
    ['event_description', config.event_description || defaultConfig.event_description],
    ['organizer_name', config.organizer_name || defaultConfig.organizer_name],
    ['contact_email', config.contact_email || defaultConfig.contact_email],
    ['helpdesk_number', config.helpdesk_number || defaultConfig.helpdesk_number]
  ]);
}

// Initialize Element SDK
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues
  });
}

// Event name mapping
const eventNames = {
  'workshop-ai': 'AI Workshop',
  'workshop-web': 'Web Dev',
  'seminar-cloud': 'Cloud Computing',
  'seminar-security': 'Cybersecurity',
  'hackathon': 'Hackathon',
  'networking': 'Networking'
};

// Update participants table
function updateParticipantsTable() {
  const tbody = document.getElementById('participants-table');
  const count = document.getElementById('participant-count');
  
  tbody.innerHTML = participants.map(p => `
    <tr class="hover:bg-amber-50 transition-colors">
      <td class="px-6 py-4 font-medium">${p.name}</td>
      <td class="px-6 py-4 text-gray-600">${p.email}</td>
      <td class="px-6 py-4 text-gray-600">${p.phone}</td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">${p.event}</span>
      </td>
      <td class="px-6 py-4">
        <span class="px-3 py-1 ${p.mode === 'Online' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'} rounded-full text-sm">
          ${p.mode === 'Online' ? '🌐' : '🏢'} ${p.mode}
        </span>
      </td>
    </tr>
  `).join('');
  
  count.textContent = participants.length;
}

// Form submission handler
document.getElementById('registration-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  const eventValue = formData.get('event');
  const modeValue = formData.get('mode');
  
  const newParticipant = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    event: eventNames[eventValue] || eventValue,
    mode: modeValue.charAt(0).toUpperCase() + modeValue.slice(1)
  };
  
  participants.push(newParticipant);
  updateParticipantsTable();
  
  // Show success message
  const successMsg = document.getElementById('success-message');
  successMsg.classList.add('show');
  
  // Hide after 5 seconds
  setTimeout(() => {
    successMsg.classList.remove('show');
  }, 5000);
  
  // Reset form
  this.reset();
  
  // Scroll to participants table
  document.getElementById('participants-table').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Form reset handler
document.getElementById('registration-form').addEventListener('reset', function() {
  const successMsg = document.getElementById('success-message');
  successMsg.classList.remove('show');
});

// CF Challenge Logic
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9d24ca3781387f8a',t:'MTc3MTgyOTQzNi4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
