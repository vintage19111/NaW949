// Данные этажей: каждый объект хранит тип, подпись, иконку и область CSS Grid.
const floors = [
  {
    "number": 1,
    "title": "Первый этаж",
    "objects": [
      {
        "type": "exit",
        "label": "",
        "area": "exit1-1",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Зам. директора",
        "area": "assistant-director1",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Бухгалтерия",
        "area": "accounting",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Зам. директора",
        "area": "assistant-director2",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Конференц-зал",
        "area": "conference-room",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Зам. Директора",
        "area": "cab-staff_1-1",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "Завхоз",
        "area": "cab-104",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit1-2",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor11",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor12",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor13",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor14",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor15",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor16",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor17",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor18",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor19",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "service-room",
        "label": "Хозблок",
        "area": "cab-staff_1-2",
        "icon": null,
        "classes": [
          "horizontal-object",
          "service-room"
        ]
      },
      {
        "type": "room",
        "label": "Канцелярия",
        "area": "chancellery",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "recreation-zone",
        "label": "",
        "area": "Chill_1-1",
        "icon": {
          "src": "static/image/sofa main.png",
          "alt": "sofa"
        },
        "classes": [
          "horizontal-object",
          "recreation-zone"
        ]
      },
      {
        "type": "room",
        "label": "102",
        "area": "cab-105",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-top1",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor110",
        "icon": null,
        "classes": [
          "corridor_left-border",
          "corridor_right-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "fake_corridor1",
        "icon": null,
        "classes": ["fake_corridor1"]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor111",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "service-room",
        "label": "Гардероб",
        "area": "dressing-room",
        "icon": null,
        "classes": [
          "dressing-room"
        ]
      },
      {
        "type": "service-room",
        "label": "Столовая",
        "area": "eat-room",
        "icon": null,
        "classes": [
          "dining-room"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor112",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor113",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor114",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor115",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor-to-eat",
        "icon": null,
        "classes": []
      },
      {
        "type": "service-room",
        "label": "",
        "area": "hospital",
        "icon": {
          "src": "static/image/med.png",
          "alt": ""
        },
        "classes": [
          "horizontal-object",
          "medical-room"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-w-bot1",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "110",
        "area": "cab-110",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "стимул",
        "area": "cab-117",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "111",
        "area": "cab-111",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "service-room",
        "label": "Хозблок",
        "area": "cab-122",
        "icon": null,
        "classes": [
          "horizontal-object",
          "service-room"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-bot1",
        "icon": {
          "src": "static/image/icons8-wc-man-50.png",
          "alt": "man toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor1165",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "fake_corridor2",
        "icon": null,
        "classes": ["fake_corridor2"]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor116",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor117",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor118",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor119",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor120",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor121",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor122",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor123",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor124",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit1-3",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "109",
        "area": "cab-109",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "108",
        "area": "cab-108",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "107",
        "area": "cab-107",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "106",
        "area": "cab-106",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit1-4",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      }
    ]
  },
  {
    "number": 2,
    "title": "Второй этаж",
    "objects": [
      {
        "type": "exit",
        "label": "",
        "area": "exit2-1",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "202",
        "area": "cab-202",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "203",
        "area": "cab-203",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "service-room",
        "label": "Хозблок",
        "area": "cab-staff",
        "icon": null,
        "classes": [
          "horizontal-object",
          "service-room"
        ]
      },
      {
        "type": "room",
        "label": "204",
        "area": "cab-204",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit2-2",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor21",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor22",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor23",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor24",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor25",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor26",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor27",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor28",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor29",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor295",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-w-top2",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "201",
        "area": "cab-201",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "recreation-zone",
        "label": "",
        "area": "chill2-1",
        "icon": {
          "src": "static/image/sofa main.png",
          "alt": "sofa"
        },
        "classes": [
          "horizontal-object",
          "recreation-zone"
        ]
      },
      {
        "type": "room",
        "label": "205",
        "area": "cab-205",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-top2",
        "icon": {
          "src": "static/image/icons8-wc-man-50.png",
          "alt": "man toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "216",
        "area": "cab-216",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor210",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "215",
        "area": "cab-215",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor211",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "214",
        "area": "cab-214",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor212",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "213",
        "area": "cab-213",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor213",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "212",
        "area": "cab-212",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor214",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "recreation-zone",
        "label": "",
        "area": "active_hall",
        "icon": {
          "src": "static/image/microphone.png",
          "alt": "microphone"
        },
        "classes": [
          "vertical-object",
          "assembly-hall"
        ]
      },
      {
        "type": "recreation-zone",
        "label": "",
        "area": "gym",
        "icon": {
          "src": "static/image/gym.png",
          "alt": "dumbbell"
        },
        "classes": [
          "vertical-object",
          "gym-room"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor215",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-w-bot2",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "210",
        "area": "cab-210",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "recreation-zone",
        "label": "",
        "area": "chill2-2",
        "icon": {
          "src": "static/image/sofa main.png",
          "alt": "sofa"
        },
        "classes": [
          "horizontal-object",
          "recreation-zone"
        ]
      },
      {
        "type": "room",
        "label": "211",
        "area": "cab-211",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-bot2",
        "icon": {
          "src": "static/image/icons8-wc-man-50.png",
          "alt": "man toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor216",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor217",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor218",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor219",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor220",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor221",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor222",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor223",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor224",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit2-3",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "209",
        "area": "cab-209",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "208",
        "area": "cab-208",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "207",
        "area": "cab-207",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "206",
        "area": "cab-206",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit2-4",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      }
    ]
  },
  {
    "number": 3,
    "title": "Третий этаж",
    "objects": [
      {
        "type": "exit",
        "label": "",
        "area": "exit3-1",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "302",
        "area": "cab-302",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "303",
        "area": "cab-303",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "service-room",
        "label": "Хозблок",
        "area": "cab-staff",
        "icon": null,
        "classes": [
          "horizontal-object",
          "service-room"
        ]
      },
      {
        "type": "room",
        "label": "304",
        "area": "cab-304",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit3-2",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor31",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor32",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor33",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor34",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor35",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor36",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor37",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor38",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor39",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor395",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-w-top3",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "301",
        "area": "cab-301",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "300",
        "area": "cab-300",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "305",
        "area": "cab-305",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-top3",
        "icon": {
          "src": "static/image/icons8-wc-man-50.png",
          "alt": "man toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "316",
        "area": "cab-316",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor310",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "315",
        "area": "cab-315",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor311",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "314",
        "area": "cab-314",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor312",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "313",
        "area": "cab-313",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor313",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "312",
        "area": "cab-312",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor314",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "room",
        "label": "318",
        "area": "cab-318",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "room",
        "label": "320",
        "area": "cab-320",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "room",
        "label": "319",
        "area": "cab-319",
        "icon": null,
        "classes": [
          "vertical-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor315",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-w-bot3",
        "icon": {
          "src": "static/image/icons8-wc-woman-50.png",
          "alt": "woman toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "310",
        "area": "cab-310",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "317",
        "area": "cab-317",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "323",
        "area": "cab-323",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "311",
        "area": "cab-311",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "322",
        "area": "cab-322",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "toilet",
        "label": "",
        "area": "wc-m-bot3",
        "icon": {
          "src": "static/image/icons8-wc-man-50.png",
          "alt": "man toilet"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor316",
        "icon": null,
        "classes": [
          "corridor_left-border"
        ]
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor317",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor318",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor319",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor320",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor321",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor322",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor323",
        "icon": null,
        "classes": []
      },
      {
        "type": "corridor",
        "label": "",
        "area": "corridor324",
        "icon": null,
        "classes": [
          "corridor_right-border"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit3-3",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "309",
        "area": "cab-309",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "308",
        "area": "cab-308",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "307",
        "area": "cab-307",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "room",
        "label": "306",
        "area": "cab-306",
        "icon": null,
        "classes": [
          "horizontal-object"
        ]
      },
      {
        "type": "exit",
        "label": "",
        "area": "exit3-4",
        "icon": {
          "src": "static/image/exit.png",
          "alt": "exit"
        },
        "classes": [
          "horizontal-object"
        ]
      }
    ]
  }
];

// Создаёт элементы карты из доверенных статических данных, используя textContent для подписей.
function createMapObject(object, floorNumber) {
    const element = document.createElement("div");
    element.classList.add("map-object", object.type);
    if (["room", "service-room", "exit", "toilet", "recreation-zone"].includes(object.type)) element.classList.add("cabinet");
    object.classes.forEach((className) => element.classList.add(className));
    element.style.gridArea = object.area;
    element.dataset.mapArea = object.area;
    element.dataset.floor = String(floorNumber);
    element.dataset.objectType = object.type;
    const objectName = object.label || ({
        exit: "Выход на лестницу",
        toilet: object.icon?.alt === "woman toilet" ? "Женский туалет" : "Мужской туалет",
        "recreation-zone": object.icon?.alt === "sofa" ? "Зона отдыха" : object.icon?.alt === "microphone" ? "Актовый зал" : "Спортзал",
        "service-room": object.icon?.src?.endsWith("med.png") ? "Медпункт" : "Служебное помещение"
    }[object.type] || "Объект");
    element.dataset.roomName = objectName;
    if (object.type === "room" && /^\d+$/.test(object.label)) {
        element.dataset.roomNumber = object.label;
    }

    if (object.icon) {
        const image = document.createElement("img");
        image.src = object.icon.src;
        image.alt = object.type === "exit" ? "Выход на лестницу" : object.icon.alt;
        element.append(image);
    }
    if (object.label) {
        const label = document.createElement("span");
        label.textContent = object.label;
        element.append(label);
    }
    return element;
}

// Сохраняет три сетки этажей и создаёт контейнеры, которые использует навигация.
function renderFloors() {
    const mapRoot = document.querySelector("#floor-maps");
    if (!mapRoot) return;
    floors.forEach((floor) => {
        const container = document.createElement("section");
        container.classList.add("floor", "floor-map");
        container.dataset.floorBlock = String(floor.number);
        container.dataset.floor = String(floor.number);
        container.setAttribute("aria-label", floor.title);
        if (floor.number !== 3) container.classList.add("hidden");

        const content = document.createElement("div");
        content.classList.add("floor-content");
        floor.objects.forEach((object) => content.append(createMapObject(object, floor.number)));
        container.append(content);
        mapRoot.append(container);
    });
}

const burger = document.querySelector(".burger-menu");
const nav = document.querySelector(".header_menu-nav");
const body = document.body;

if (burger && nav) {
    burger.addEventListener("click", () => {
        burger.classList.toggle("active");
        nav.classList.toggle("active");
        body.classList.toggle("menu-open");
    });
}

document.querySelectorAll(".header_menu-item a").forEach((link) => {
    link.addEventListener("click", () => {
        burger?.classList.remove("active");
        nav?.classList.remove("active");
        body.classList.remove("menu-open");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    renderFloors();
    const buttons = document.querySelectorAll(".floor-btn");
    const floorBlocks = document.querySelectorAll(".floor");
    const title = document.querySelector(".floor-title");

    function showFloor(number) {
        floorBlocks.forEach((block) => block.classList.add("hidden"));
        const activeFloor = document.querySelector(`[data-floor-block="${number}"]`);
        if (activeFloor) activeFloor.classList.remove("hidden");
        const selected = floors.find((floor) => String(floor.number) === String(number));
        if (title && selected) title.textContent = selected.title;
        buttons.forEach((button) => button.classList.toggle("active", button.dataset.floor === String(number)));
    }

    initRoomSearch({ showFloor, floors });

    buttons.forEach((button) => button.addEventListener("click", () => showFloor(button.dataset.floor)));
    showFloor(3);
    initMobileInteractive();
});

function initThemeToggle() {
    const root = document.documentElement;
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const updateButton = () => {
        const isDark = root.dataset.theme === "dark";
        button.setAttribute("aria-pressed", String(isDark));
        button.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
        button.textContent = isDark ? "☀️ Светлая тема" : "🌙 Тёмная тема";
    };
    updateButton();
    button.addEventListener("click", () => {
        const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = nextTheme;
        updateButton();
        try { localStorage.setItem("naw949-theme", nextTheme); } catch { /* Theme still works for this page. */ }
    });
}

function initRoomSearch({ showFloor, floors: floorData }) {
    const form = document.querySelector(".room-search");
    const input = document.querySelector("#cabinet-search");
    const results = document.querySelector("#search-results");
    const clearButton = document.querySelector(".search-clear");
    const status = document.querySelector("#search-status");
    const mapRoot = document.querySelector("#floor-maps");
    if (!form || !input || !results || !clearButton || !status || !mapRoot) {
        console.warn("Поиск кабинетов отключён: не найдена поисковая панель или карта.");
        return;
    }

    const indexedTypes = new Set(["room", "service-room", "toilet", "recreation-zone", "exit"]);
    const limit = 10;
    let activeIndex = -1;
    let indexedObjects = [];
    let highlightedObject = null;
    let lastSelectedKey = "";

    function normalize(value) {
        return value.toLocaleLowerCase("ru").trim().replace(/\s+/g, " ");
    }

    function matchesQuery(item, query) {
        const aliases = item.type === "exit" ? " лестница" : "";
        return normalize(`${item.roomNumber} ${item.name}${aliases}`).includes(query);
    }

    function buildIndex() {
        indexedObjects = [];
        floorData.forEach((floor) => {
            const floorElement = mapRoot.querySelector(`[data-floor-block="${floor.number}"]`);
            if (!floorElement) {
                console.warn(`Поиск: не найдена карта ${floor.title}.`);
                return;
            }
            floor.objects.forEach((object) => {
                if (!indexedTypes.has(object.type)) return;
                const element = floorElement.querySelector(`[data-map-area="${object.area}"]`);
                if (!element) {
                    console.warn(`Поиск: объект «${object.label || object.area}» не создан на карте.`);
                    return;
                }
                const roomNumber = object.type === "room" && /^\d+$/.test(object.label || "") ? object.label : "";
                const name = element.dataset.roomName || object.label || "Объект";
                indexedObjects.push({ floor: floor.number, floorTitle: floor.title, type: object.type, roomNumber, name, element, key: `${floor.number}:${object.area}` });
            });
        });
    }

    function clearHighlight() {
        if (highlightedObject) highlightedObject.classList.remove("search-highlight");
        highlightedObject = null;
    }

    function closeResults() {
        results.hidden = true;
        input.setAttribute("aria-expanded", "false");
        input.setAttribute("aria-activedescendant", "");
        activeIndex = -1;
    }

    function updateActiveOption() {
        const options = results.querySelectorAll('[role="option"]');
        options.forEach((option, index) => {
            option.setAttribute("aria-selected", String(index === activeIndex));
            if (index === activeIndex) {
                input.setAttribute("aria-activedescendant", option.id);
                option.scrollIntoView({ block: "nearest" });
            }
        });
    }

    function selectResult(item) {
        if (!item || !item.element?.isConnected) {
            status.textContent = "Не удалось открыть объект на карте.";
            console.warn("Поиск: выбранный объект отсутствует на карте.");
            return;
        }
        const floorElement = mapRoot.querySelector(`[data-floor-block="${item.floor}"]`);
        if (!floorElement) {
            status.textContent = "Не удалось найти этаж объекта.";
            console.warn(`Поиск: этаж ${item.floor} отсутствует.`);
            return;
        }
        if (lastSelectedKey === item.key && input.value.trim()) {
            clearSearch();
            return;
        }

        clearHighlight();
        showFloor(item.floor);
        closeResults();
        lastSelectedKey = item.key;
        requestAnimationFrame(() => {
            const container = mapRoot.querySelector(`[data-floor-block="${item.floor}"]`);
            if (!container || !item.element.isConnected) return;
            const rect = item.element.getBoundingClientRect();
            if (!rect.width || !rect.height) {
                status.textContent = "Не удалось определить положение объекта на карте.";
                console.warn("Поиск: у объекта отсутствуют координаты.");
                return;
            }
            centerMapOnObject(container, item.element);
            item.element.classList.remove("search-highlight");
            void item.element.offsetWidth;
            item.element.classList.add("search-highlight");
            highlightedObject = item.element;
            status.textContent = `${item.name}, ${item.floorTitle}`;
        });
    }

    function renderResults() {
        clearHighlight();
        const query = normalize(input.value);
        clearButton.hidden = !input.value;
        results.replaceChildren();
        activeIndex = -1;
        if (!query) {
            closeResults();
            status.textContent = "";
            return;
        }
        const matches = indexedObjects.filter((item) => matchesQuery(item, query)).slice(0, limit);
        if (!matches.length) {
            closeResults();
            status.textContent = "Ничего не найдено.";
            return;
        }
        matches.forEach((item, index) => {
            const option = document.createElement("li");
            option.id = `search-option-${index}`;
            option.className = "search-result";
            option.setAttribute("role", "option");
            option.setAttribute("aria-selected", "false");
            const label = document.createElement("span");
            label.className = "search-result__name";
            label.textContent = item.roomNumber ? `Кабинет ${item.roomNumber}` : item.name;
            const floorLabel = document.createElement("span");
            floorLabel.className = "search-result__floor";
            floorLabel.textContent = item.floorTitle;
            option.append(label, floorLabel);
            option.addEventListener("mousedown", (event) => event.preventDefault());
            option.addEventListener("click", () => selectResult(item));
            results.append(option);
        });
        results.hidden = false;
        input.setAttribute("aria-expanded", "true");
        status.textContent = matches.length === limit ? `Показаны первые ${limit} результатов.` : `${matches.length} результатов.`;
    }

    function clearSearch() {
        input.value = "";
        clearButton.hidden = true;
        clearHighlight();
        lastSelectedKey = "";
        results.replaceChildren();
        closeResults();
        status.textContent = "Поиск очищен.";
        input.focus();
    }

    input.addEventListener("input", renderResults);
    form.addEventListener("submit", (event) => event.preventDefault());
    input.addEventListener("keydown", (event) => {
        const options = results.querySelectorAll('[role="option"]');
        if (event.key === "ArrowDown" && options.length) {
            event.preventDefault();
            activeIndex = (activeIndex + 1) % options.length;
            updateActiveOption();
        } else if (event.key === "ArrowUp" && options.length) {
            event.preventDefault();
            activeIndex = activeIndex <= 0 ? options.length - 1 : activeIndex - 1;
            updateActiveOption();
        } else if (event.key === "Enter" && !results.hidden) {
            const selected = indexedObjects.filter((item) => matchesQuery(item, normalize(input.value))).slice(0, limit)[activeIndex < 0 ? 0 : activeIndex];
            if (selected) {
                event.preventDefault();
                selectResult(selected);
            }
        } else if (event.key === "Escape" && !results.hidden) {
            event.preventDefault();
            closeResults();
        }
    });
    clearButton.addEventListener("click", clearSearch);
    document.addEventListener("click", (event) => {
        if (!event.target.closest(".room-search")) closeResults();
    });
    buildIndex();
}

function centerMapOnObject(container, target) {
    const content = container.querySelector(".floor-content");
    if (!content) return;
    if (window.matchMedia("(max-width: 750px)").matches) {
        let mapRect = container.getBoundingClientRect();
        if (mapRect.bottom <= 0 || mapRect.top >= window.innerHeight) {
            container.scrollIntoView({ block: "nearest" });
            mapRect = container.getBoundingClientRect();
        }
        const targetRect = target.getBoundingClientRect();
        const visibleTop = Math.max(0, mapRect.top);
        const visibleBottom = Math.min(window.innerHeight, mapRect.bottom);
        const visibleCenterY = visibleBottom > visibleTop
            ? (visibleTop + visibleBottom) / 2
            : window.innerHeight / 2;
        const dx = mapRect.left + mapRect.width / 2 - (targetRect.left + targetRect.width / 2);
        const dy = visibleCenterY - (targetRect.top + targetRect.height / 2);
        const transform = container._mapTransformState;
        if (transform) {
            const state = transform.state;
            state.startX += dx;
            state.startY += dy;
            transform.setTransform();
        }
    } else {
        const hasScrollableMap = container.scrollWidth > container.clientWidth || container.scrollHeight > container.clientHeight;
        if (hasScrollableMap) {
            const mapRect = container.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();
            const dx = mapRect.left + mapRect.width / 2 - (targetRect.left + targetRect.width / 2);
            const dy = mapRect.top + mapRect.height / 2 - (targetRect.top + targetRect.height / 2);
            container.scrollBy({ left: -dx, top: -dy, behavior: "smooth" });
        } else {
            target.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
        }
    }
}

function initMobileInteractive() {
    const containers = document.querySelectorAll('.floor');
    
    containers.forEach(container => {
        const content = container.querySelector('.floor-content');
        if (!content) return;


        let state = {
            scale: 1,      
            panning: false,  
            pointX: 0,       
            pointY: 0,       
            startDist: 0,      
            startX: 0,         
            startY: 0          
        };


        const setTransform = () => {
            content.style.transform = `translate(${state.startX}px, ${state.startY}px) scale(${state.scale})`;
        };
        container._mapTransformState = { state, setTransform };


        container.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {

                state.panning = true;

                state.pointX = e.touches[0].clientX - state.startX;
                state.pointY = e.touches[0].clientY - state.startY;
            } else if (e.touches.length === 2) {

                state.panning = false; 
                state.startDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
            }
        }, { passive: false });

        container.addEventListener('touchmove', (e) => {
            e.preventDefault();

            if (e.touches.length === 1 && state.panning) {
                state.startX = e.touches[0].clientX - state.pointX;
                state.startY = e.touches[0].clientY - state.pointY;
                setTransform();

            } else if (e.touches.length === 2) {

                const dist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );


                if (state.startDist > 0) {
                    const delta = dist / state.startDist;
                    

                    const newScale = state.scale * delta;
                    

                    state.startDist = dist;


                    state.scale = Math.min(Math.max(0.5, newScale), 4);
                    setTransform();
                }
            }
        }, { passive: false });


        container.addEventListener('touchend', (e) => {

            if (e.touches.length === 0) {
                state.panning = false;
            } else if (e.touches.length === 1) {

                state.pointX = e.touches[0].clientX - state.startX;
                state.pointY = e.touches[0].clientY - state.startY;
                state.panning = true;
            }
        });
    });
}
