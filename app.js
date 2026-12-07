(function () {
  'use strict';

  angular.module('kenyaApp', [])

  .controller('MainCtrl', function () {
    this.navOpen = false;
  })

  .controller('DestCtrl', function () {
    var vm = this;
    vm.filter = 'all';

    vm.list = [
      {
        name: 'Maasai Mara National Reserve',
        category: 'safari',
        tag: 'Safari',
        image: 'images/mara.webp',
        description: "Kenya's most famous reserve. Endless golden plains, high densities of lions, cheetahs and leopards, and the annual Great Migration (July–October).",
        bestFor: 'Big cats & Migration',
        bestTime: 'Jul – Oct'
      },
      {
        name: 'Amboseli National Park',
        category: 'safari',
        tag: 'Safari',
        image: 'images/elephants.webp',
        description: 'Famous for large elephant herds and breathtaking views of Mount Kilimanjaro rising behind the plains. Excellent for photography.',
        bestFor: 'Elephants & Kilimanjaro views',
        bestTime: 'Jun – Oct, Jan – Feb'
      },
      {
        name: 'Tsavo East & West',
        category: 'safari',
        tag: 'Safari',
        image: 'images/savanna.webp',
        description: "Kenya's largest protected area. Vast wilderness, red elephants (dusted with red soil), volcanic landscapes and fewer crowds than the Mara.",
        bestFor: 'Wilderness & space',
        bestTime: 'Jun – Oct'
      },
      {
        name: 'Nairobi National Park',
        category: 'safari',
        tag: 'Safari',
        image: 'images/giraffe.webp',
        description: 'The only national park in the world inside a capital city. Spot rhinos, lions and giraffes with Nairobi\'s skyline as the backdrop.',
        bestFor: 'Easy first safari',
        bestTime: 'Year-round (best Jun–Oct)'
      },
      {
        name: 'Diani Beach',
        category: 'coast',
        tag: 'Coast',
        image: 'images/beach.webp',
        description: "Soft white sand, turquoise water and palm trees. One of Africa's best beaches — perfect for relaxing after a safari.",
        bestFor: 'Beach & water sports',
        bestTime: 'Dec – Mar, Jul – Oct'
      },
      {
        name: 'Lamu Old Town',
        category: 'coast',
        tag: 'Culture',
        image: 'images/zebras.webp',
        description: "UNESCO World Heritage Site and East Africa's oldest Swahili settlement. Narrow streets, carved doors, dhows and a unique island pace of life.",
        bestFor: 'Culture & history',
        bestTime: 'Year-round'
      },
      {
        name: 'Lake Nakuru National Park',
        category: 'mountain',
        tag: 'Wildlife',
        image: 'images/nakuru.webp',
        description: 'Famous for flamingos (when present) and one of the best places in Kenya to see both black and white rhinos. Compact and easy to explore.',
        bestFor: 'Rhinos & birds',
        bestTime: 'Year-round'
      },
      {
        name: 'Mount Kenya',
        category: 'mountain',
        tag: 'Adventure',
        image: 'images/mountain.webp',
        description: "Africa's second-highest peak. Alpine scenery, glaciers, unique vegetation and excellent trekking routes (Point Lenana is popular).",
        bestFor: 'Hiking & mountain views',
        bestTime: 'Jan – Feb, Aug – Sep'
      }
    ];

    vm.setFilter = function (f) {
      vm.filter = f;
    };

    vm.categoryFilter = function (item) {
      if (vm.filter === 'all') return true;
      return item.category === vm.filter;
    };
  })

  .controller('QuizCtrl', function () {
    var vm = this;

    vm.questions = [
      {
        question: 'Which national reserve is most famous for the Great Migration in Kenya?',
        options: ['Amboseli National Park', 'Maasai Mara National Reserve', 'Tsavo East National Park', 'Lake Nakuru National Park'],
        answer: 1,
        explanation: 'The Maasai Mara is where the herds cross from the Serengeti, typically between July and October.'
      },
      {
        question: 'What makes Nairobi National Park unique?',
        options: [
          'It has the highest mountain in Africa',
          'It is the only national park located inside a capital city',
          'It is the largest park in Kenya',
          'It is only accessible by boat'
        ],
        answer: 1,
        explanation: "Nairobi National Park sits on the edge of the capital, with the city skyline visible while viewing wildlife."
      },
      {
        question: 'Which animal is Amboseli National Park especially famous for?',
        options: ['Flamingos', 'Mountain gorillas', 'Large elephant herds', 'Penguins'],
        answer: 2,
        explanation: 'Amboseli is renowned for its big-tusked elephant herds and views of Mount Kilimanjaro.'
      },
      {
        question: 'When is the best time to see the Great Migration in the Maasai Mara?',
        options: ['January – March', 'April – May', 'July – October', 'November – December'],
        answer: 2,
        explanation: 'The herds usually arrive in the Mara around July and remain until about October.'
      },
      {
        question: 'Lamu Old Town is recognised by UNESCO mainly for its…',
        options: ['Modern skyscrapers', 'Swahili architecture and culture', 'Volcanoes', 'Desert dunes'],
        answer: 1,
        explanation: "Lamu is East Africa's oldest and best-preserved Swahili settlement and a UNESCO World Heritage Site."
      },
      {
        question: "Which of these is NOT one of the classic 'Big Five' animals?",
        options: ['Lion', 'Elephant', 'Cheetah', 'Rhino'],
        answer: 2,
        explanation: 'The Big Five are lion, leopard, elephant, buffalo and rhino. Cheetahs are amazing but not part of the original Big Five list.'
      }
    ];

    vm.current = 0;
    vm.score = 0;
    vm.answered = false;
    vm.selected = null;
    vm.lastCorrect = false;
    vm.finished = false;
    vm.progress = 0;

    vm.select = function (index) {
      if (vm.answered) return;
      vm.selected = index;
      vm.answered = true;
      vm.lastCorrect = index === vm.questions[vm.current].answer;
      if (vm.lastCorrect) vm.score++;
    };

    vm.next = function () {
      if (vm.current >= vm.questions.length - 1) {
        vm.finished = true;
        vm.progress = 100;
        var percent = Math.round((vm.score / vm.questions.length) * 100);
        if (percent === 100) vm.resultMessage = "Outstanding! You're a Kenya tourism expert.";
        else if (percent >= 70) vm.resultMessage = 'Great job! You know a lot about Kenya.';
        else if (percent >= 40) vm.resultMessage = 'Good effort! Review the sections above and try again.';
        else vm.resultMessage = 'Keep exploring the page — there is lots to learn about Kenya!';
      } else {
        vm.current++;
        vm.answered = false;
        vm.selected = null;
        vm.progress = (vm.current / vm.questions.length) * 100;
      }
    };

    vm.restart = function () {
      vm.current = 0;
      vm.score = 0;
      vm.answered = false;
      vm.selected = null;
      vm.finished = false;
      vm.progress = 0;
    };
  })

  .controller('ChatCtrl', function ($timeout) {
    var vm = this;
    vm.open = false;
    vm.input = '';
    vm.messages = [];
    vm.welcomed = false;

    var hotels = [
      { name: 'Mara Leisure Camp', area: 'Maasai Mara', location: 'Near Talek River, inside/near reserve', tier: 'budget', price: 'USD 150-250 per person per night (full board)', notes: 'Good entry-level tented camp option.' },
      { name: 'Sarova Mara Game Camp', area: 'Maasai Mara', location: 'Maasai Mara National Reserve', tier: 'mid', price: 'USD 250-450 per person per night (full board)', notes: 'Popular mid-range camp with solid game viewing access.' },
      { name: 'Ashnil Mara Camp', area: 'Maasai Mara', location: 'Maasai Mara National Reserve', tier: 'mid', price: 'USD 200-400 per person per night', notes: 'Mid-range lodge style accommodation.' },
      { name: 'Governors Camp', area: 'Maasai Mara', location: 'Musiara Marsh area', tier: 'luxury', price: 'From approx USD 650-1000+ per person per night (all-inclusive)', notes: 'Historic camp in a prime wildlife area.' },
      { name: 'andBeyond Bateleur Camp', area: 'Maasai Mara', location: 'Western Mara / Kichwa Tembo area', tier: 'luxury', price: 'Approx USD 1245-2600 per person per night (all-inclusive, season dependent)', notes: 'High-end classic safari camp. Park fees often extra.' },
      { name: 'Angama Mara', area: 'Maasai Mara', location: 'Escarpment above the Mara Triangle', tier: 'luxury', price: 'Approx USD 1850-2750 per person per night (season dependent)', notes: 'Famous for dramatic views. Park fees and vehicle usually extra.' },
      { name: 'Mahali Mzuri', area: 'Maasai Mara', location: 'Olare Motorogi Conservancy', tier: 'luxury', price: 'Approx USD 1500-2500+ per person per night', notes: 'Virgin Limited Edition camp in a private conservancy.' },
      { name: 'Sentrim Amboseli', area: 'Amboseli', location: 'Amboseli National Park area', tier: 'mid', price: 'Approx USD 150-300 per person per night', notes: 'Mid-range option with good park access.' },
      { name: 'Amboseli Sopa Lodge', area: 'Amboseli', location: 'Near Amboseli National Park', tier: 'mid', price: 'Approx USD 180-350 per person per night', notes: 'Established lodge popular with groups.' },
      { name: 'Tortilis Camp', area: 'Amboseli', location: 'Amboseli / Chyulu Hills area', tier: 'luxury', price: 'From approx USD 330+ per person per night', notes: 'Tented camp with Kilimanjaro views and strong elephant viewing.' },
      { name: 'Ol Tukai Lodge', area: 'Amboseli', location: 'Inside Amboseli National Park', tier: 'mid-luxury', price: 'Approx USD 250-450 per person per night', notes: 'Central location inside the park.' },
      { name: 'Germano Cottages', area: 'Diani', location: 'Diani Beach, Ukunda', tier: 'budget', price: 'From approx USD 30-70 per room per night', notes: 'Budget-friendly beach option.' },
      { name: 'Flamboyant Diani Beach', area: 'Diani', location: 'Diani Beach', tier: 'budget-mid', price: 'From approx USD 50-100 per room per night', notes: 'Well-rated beach property.' },
      { name: 'Diani Reef Beach Resort', area: 'Diani', location: 'Diani Beach', tier: 'mid', price: 'Approx USD 150-300 per room per night', notes: 'Full resort facilities on the beach.' },
      { name: 'Leopard Beach Resort', area: 'Diani', location: 'Diani Beach', tier: 'mid-luxury', price: 'Approx USD 180-350 per room per night', notes: 'Popular mid-to-upscale beach resort.' },
      { name: 'Ibis Styles Nairobi', area: 'Nairobi', location: 'Nairobi city', tier: 'budget-mid', price: 'From approx USD 50-100 per room per night', notes: 'Reliable city hotel for short stays.' },
      { name: 'Crowne Plaza Nairobi Airport', area: 'Nairobi', location: 'Near Jomo Kenyatta International Airport', tier: 'mid', price: 'From approx USD 140-200 per room per night', notes: 'Convenient for early/late flights.' },
      { name: 'Villa Rosa Kempinski', area: 'Nairobi', location: 'Nairobi city centre / Westlands area', tier: 'luxury', price: 'From approx USD 250-450+ per room per night', notes: '5-star city hotel.' },
      { name: 'Giraffe Manor', area: 'Nairobi', location: 'Langata, Nairobi', tier: 'luxury', price: 'Approx USD 1100-1500+ per person per night', notes: 'Iconic experience with resident Rothschild giraffes. Very limited rooms.' }
    ];

    function add(text, who) {
      vm.messages.push({ text: text, who: who });
    }

    vm.welcome = function () {
      if (!vm.welcomed) {
        add(
          "Hello. I can help you find hotels and lodges in Kenya.\n\nTry asking about:\n- Hotels in Maasai Mara\n- Budget places in Diani\n- Luxury Amboseli lodges\n- Nairobi airport hotels\n\nPrices are approximate (2025-2026 ranges) and change by season. Always confirm current rates before booking.",
          'bot'
        );
        vm.welcomed = true;
      }
    };

    function findHotels(query) {
      var q = query.toLowerCase();
      var results = hotels.slice();

      if (q.indexOf('mara') !== -1 || q.indexOf('masai') !== -1 || q.indexOf('maasai') !== -1) {
        results = results.filter(function (h) { return h.area === 'Maasai Mara'; });
      } else if (q.indexOf('amboseli') !== -1 || q.indexOf('kilimanjaro') !== -1) {
        results = results.filter(function (h) { return h.area === 'Amboseli'; });
      } else if (q.indexOf('diani') !== -1 || q.indexOf('beach') !== -1 || q.indexOf('mombasa') !== -1 || q.indexOf('coast') !== -1) {
        results = results.filter(function (h) { return h.area === 'Diani'; });
      } else if (q.indexOf('nairobi') !== -1 || q.indexOf('airport') !== -1 || q.indexOf('city') !== -1) {
        results = results.filter(function (h) { return h.area === 'Nairobi'; });
      }

      if (q.indexOf('budget') !== -1 || q.indexOf('cheap') !== -1 || q.indexOf('affordable') !== -1) {
        results = results.filter(function (h) { return h.tier.indexOf('budget') !== -1; });
      } else if (q.indexOf('luxury') !== -1 || q.indexOf('high end') !== -1 || q.indexOf('5 star') !== -1) {
        results = results.filter(function (h) { return h.tier.indexOf('luxury') !== -1; });
      } else if (q.indexOf('mid') !== -1) {
        results = results.filter(function (h) { return h.tier.indexOf('mid') !== -1; });
      }

      return results;
    }

    function formatHotel(h) {
      return h.name + '\nLocation: ' + h.location + '\nArea: ' + h.area + '\nStyle: ' + h.tier + '\nApprox price: ' + h.price + '\nNote: ' + h.notes;
    }

    vm.send = function () {
      var text = (vm.input || '').trim();
      if (!text) return;
      add(text, 'user');
      vm.input = '';

      var lower = text.toLowerCase();
      var reply = '';

      if (lower.indexOf('hello') !== -1 || lower === 'hi' || lower.indexOf('hey') !== -1) {
        reply = 'Hello. Tell me which area you are interested in (Maasai Mara, Amboseli, Diani, Nairobi) and whether you prefer budget, mid-range or luxury.';
      } else if (lower.indexOf('help') !== -1) {
        reply = 'I can list hotels and lodges with approximate prices and locations for:\n- Maasai Mara\n- Amboseli\n- Diani Beach\n- Nairobi\n\nYou can also say budget, mid-range or luxury.';
      } else {
        var matches = findHotels(text);
        if (matches.length === 0) {
          reply = 'I could not find matching hotels for that request. Try specifying an area such as Maasai Mara, Amboseli, Diani or Nairobi, and optionally budget / mid-range / luxury.';
        } else {
          var limited = matches.slice(0, 5);
          reply = 'Here are ' + limited.length + ' option(s):\n\n' + limited.map(formatHotel).join('\n\n---\n\n');
          reply += '\n\nPrices are approximate educational estimates and change by season, occupancy and inclusions. Always check current rates and availability with the property or a licensed operator.';
        }
      }

      $timeout(function () {
        add(reply, 'bot');
      }, 300);
    };
  });

})();
