/* FineDayClub 冬季親子雪旅提案 — 頁面資料（由 _build_data.mjs 產生；也可直接手改）
 *
 * 內容正式來源是 Google 試算表；試算表讀不到時才用這份備份。
 * 欄位對應：route, section, name, description, map, photo
 * photo 填 img/ 資料夾中的檔名，或完整圖片網址；留空則顯示灰色占位框。
 * map 留空或設為 null 時不顯示地圖連結。
 * 圖片來源見 img/SOURCES.md。
 */
window.FDC_DATA = {
  "hero": {
    "kicker": "FINEDAYCLUB  冬季提案",
    "title": "冬季親子雪旅提案",
    "subtitle": "白馬・琵琶湖・北海道　三條路線",
    "photo": "hero-alps-winter.jpg",
    "photoLabel": "主視覺：雪景 + 親子照片",
    "intro": "為您整理白馬、琵琶湖、北海道三條冬季親子路線，方便比較後再一起排日程。"
  },
  "needs": [
    {
      "label": "人數",
      "value": "兩位大人＋一位兩歲小孩"
    },
    {
      "label": "日期",
      "value": "冬季（日期待確認）"
    },
    {
      "label": "重點需求",
      "value": "托兒讓兩位大人都能滑雪、小孩住得舒服吃得安心、大人好好吃一頓"
    }
  ],
  "service": {
    "title": "FineDayClub 為您安排",
    "items": [
      "全程專屬包車",
      "依小孩作息調整",
      "嬰兒床、兒童餐代確認",
      "旅途中隨時協助"
    ]
  },
  "compare": {
    "columns": [
      "白馬",
      "琵琶湖",
      "北海道"
    ],
    "rows": [
      {
        "label": "進出",
        "values": [
          "東京進出，​新幹線到長野再包車",
          "關西進出，​全程包車",
          "新千歲進出，​全程包車"
        ]
      },
      {
        "label": "住宿",
        "values": [
          "東京＋​THE ALPS",
          "京都＋​雄琴溫泉",
          "札幌＋​Tomamu 或二世谷"
        ]
      },
      {
        "label": "托兒",
        "values": [
          "飯店內有",
          "沒有",
          "Tomamu 飯店內有，​二世谷​在隔壁"
        ]
      },
      {
        "label": "雪場",
        "values": [
          "飯店旁，​滑進滑出",
          "和飯店分開，​要包車",
          "都在雪場旁"
        ]
      },
      {
        "label": "兩歲能玩",
        "values": [
          "溫水泳池、​玩雪區",
          "La Collina、​玩雪區",
          "冰之村、​白色戀人​公園"
        ]
      },
      {
        "label": "劣勢",
        "values": [
          "轉乘多、​周邊餐廳少",
          "沒托兒、​雪況不穩",
          "移動遠、​很冷、​托兒要早訂"
        ]
      }
    ]
  },
  "routes": [
    {
      "id": "hakuba",
      "tab": "白馬",
      "code": "ROUTE 01",
      "name": "白馬路線",
      "intro": "雪場就在飯店旁，飯店內有托兒，兩位大人都能滑。",
      "sections": [
        {
          "type": "text",
          "title": "進出",
          "body": "成田或羽田機場進出，東京到長野搭新幹線，其他段都是包車。\n去程先在東京住，也可以在輕井澤住一晚。"
        },
        {
          "type": "cards",
          "title": "東京住宿",
          "items": [
            {
              "name": "東京車站飯店",
              "description": "就在東京車站裡，隔天搭新幹線最方便。",
              "map": "https://maps.app.goo.gl/b9Abdcgb1jcVprm59",
              "photo": "tokyo-station-hotel.jpg",
              "photoLabel": "飯店照片"
            },
            {
              "name": "東京帝國飯店",
              "description": "在日比谷，館內有托兒室。",
              "map": "https://maps.app.goo.gl/kGhx4KrJgMvDiSyn6",
              "photo": "imperial-hotel-tokyo.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "輕井澤住宿",
          "items": [
            {
              "name": "星野集團 輕井澤布雷斯頓閣飯店",
              "description": "在森林裡，環境安靜。",
              "map": "https://maps.app.goo.gl/R3NyDgyoka8c9SQU9",
              "photo": "bleston-court.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "白馬住宿",
          "items": [
            {
              "name": "THE ALPS 飯店",
              "description": "就在白馬乘鞍滑雪場旁，可以滑進滑出，有溫泉、室外溫水泳池和托兒服務。",
              "map": "https://maps.app.goo.gl/jNexiy5dZ3RRKXgp9",
              "photo": "the-alps-hotel.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "雪場",
          "items": [
            {
              "name": "白馬乘鞍滑雪場",
              "description": "就在飯店旁，有給小朋友玩雪的兒童廣場。",
              "map": "https://maps.app.goo.gl/Vh8WReAZeAtxsBpH7",
              "photo": "hakuba-norikura.jpg",
              "photoLabel": "雪場照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "亮點",
          "items": [
            {
              "name": "飯店內",
              "description": "溫泉、溫水泳池和遊戲室，不出門也能玩一整天。",
              "map": null,
              "photo": "the-alps-pool.jpg",
              "photoLabel": "飯店設施照片（室外泳池）"
            },
            {
              "name": "白馬岩岳山頂觀景台",
              "description": "搭纜車上山頂，正面就是北阿爾卑斯雪山，可以坐著喝咖啡。",
              "map": "https://maps.app.goo.gl/CqHbmT2MLfcEM6Rj7",
              "photo": "hakuba-mountain-harbor.jpg",
              "photoLabel": "景點照片"
            },
            {
              "name": "白馬跳台滑雪場",
              "description": "長野冬奧用過的跳台，可以上去看選手往下跳的視角。",
              "map": "https://maps.app.goo.gl/6RaoYfRaaqSoFRre8",
              "photo": "hakuba-jump-winter.jpg",
              "photoLabel": "景點照片"
            }
          ]
        },
        {
          "type": "notes",
          "title": "需要留意",
          "body": "要經過東京和長野，交通段數比較多。\n乘鞍這一區比較安靜，飯店外的餐廳不多。\nTHE ALPS 今年是重新開幕後的第一季。\n托兒只有白天，開放日期我們將盡快與您確認。"
        }
      ]
    },
    {
      "id": "biwako",
      "tab": "琵琶湖",
      "code": "ROUTE 02",
      "name": "琵琶湖路線",
      "intro": "住京都和湖畔溫泉，吃得好、移動近，適合以輕鬆玩雪為主。",
      "sections": [
        {
          "type": "text",
          "title": "進出",
          "body": "關西機場進出，全程包車。"
        },
        {
          "type": "cards",
          "title": "京都住宿",
          "items": [
            {
              "name": "Aman 京都",
              "description": "藏在森林庭園裡，非常安靜。",
              "map": "https://maps.app.goo.gl/Umkz1fDowF8fRuxw5",
              "photo": "aman-kyoto.jpg",
              "photoLabel": "飯店照片"
            },
            {
              "name": "Ace Hotel 京都",
              "description": "在市中心，吃飯逛街都方便。",
              "map": "https://maps.app.goo.gl/mwoUeDXUxVaCTBwL9",
              "photo": "ace-hotel-kyoto.jpg",
              "photoLabel": "飯店照片"
            },
            {
              "name": "京都三井飯店",
              "description": "在二條城旁，安靜又在市區，有連通房。",
              "map": "https://maps.app.goo.gl/cQ3xXKXBLFpMDd5v8",
              "photo": "mitsui-kyoto.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "湖畔住宿",
          "items": [
            {
              "name": "雄琴溫泉 琵琶湖花街道",
              "description": "有嬰兒備品、包場溫泉和兒童餐，晚餐吃得到近江牛和湖魚。",
              "map": "https://maps.app.goo.gl/p953b6UMkBj4zapq6",
              "photo": "hanakaido.jpg",
              "photoLabel": "飯店照片"
            },
            {
              "name": "琵琶湖大塚湖畔飯店",
              "description": "湖畔飯店，離琵琶湖山谷滑雪場最近。",
              "map": "https://maps.app.goo.gl/cikhB79aoGs1iCAH8",
              "photo": "biwa-lake-otsuka.jpg",
              "photoLabel": "飯店照片"
            },
            {
              "name": "琵琶湖萬豪飯店",
              "description": "有湖景和室，部分房間有房內溫泉。",
              "map": "https://maps.app.goo.gl/98GN33LtdnzJNrm39",
              "photo": "biwako-marriott.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "雪場",
          "items": [
            {
              "name": "琵琶湖山谷滑雪場",
              "description": "山頂可以看整片琵琶湖，纜車站前有免費玩雪區。",
              "map": "https://maps.app.goo.gl/nuFwFGR73DWfkWaM9",
              "photo": "biwako-valley.jpg",
              "photoLabel": "雪場照片"
            },
            {
              "name": "箱館山滑雪場",
              "description": "坡道寬，適合輕鬆滑，有玩雪區。",
              "map": "https://maps.app.goo.gl/McLAwAgBtQK2yxNeA",
              "photo": "hakodateyama.jpg",
              "photoLabel": "雪場照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "亮點",
          "items": [
            {
              "name": "La Collina 近江八幡",
              "description": "和菓子老店「たねや」的旗艦園區，主建築屋頂長滿了草，可以邊逛邊吃現烤年輪蛋糕。",
              "map": "https://maps.app.goo.gl/vkZiD1Us3khti5X1A",
              "photo": "la-collina.jpg",
              "photoLabel": "景點照片"
            },
            {
              "name": "八幡堀",
              "description": "古城護城河，兩岸是白牆老屋和石板路，適合散步。",
              "map": "https://maps.app.goo.gl/BTHT418xmkzoNAEj7",
              "photo": "hachimanbori.jpg",
              "photoLabel": "景點照片"
            },
            {
              "name": "佐川美術館",
              "description": "建築和水庭很美，適合慢慢走。",
              "map": "https://maps.app.goo.gl/G1Hytetm878HH4T49",
              "photo": "sagawa-museum.jpg",
              "photoLabel": "景點照片"
            }
          ]
        },
        {
          "type": "notes",
          "title": "需要留意",
          "body": "雪場和飯店分開，每天要包車來回。\n雪場沒有托兒，大人想滑要輪流。\n雪況比較不穩，建議一月到二月中去。"
        }
      ]
    },
    {
      "id": "hokkaido",
      "tab": "北海道",
      "code": "ROUTE 03",
      "name": "北海道路線",
      "intro": "先住札幌，再從兩個度假村挑一個，都有托兒。",
      "sections": [
        {
          "type": "text",
          "title": "進出",
          "body": "新千歲機場進出，全程包車。先在札幌住，再去雪場。"
        },
        {
          "type": "cards",
          "title": "札幌住宿",
          "items": [
            {
              "name": "札幌美憬閣創世酒店",
              "description": "設計感強的飯店，方便在市區吃飯散步。",
              "map": "https://maps.app.goo.gl/zAp5kdkXbtm3hiAh6",
              "photo": "sosei-sapporo.jpg",
              "photoLabel": "飯店照片"
            }
          ]
        },
        {
          "type": "cards",
          "title": "札幌亮點",
          "items": [
            {
              "name": "札幌工廠",
              "description": "舊啤酒工廠改成的商場，室內大中庭適合帶小孩走走。",
              "map": "https://maps.app.goo.gl/XKWi3yHPuM2Bu9Ch8",
              "photo": "sapporo-factory.jpg",
              "photoLabel": "景點照片"
            },
            {
              "name": "白色戀人公園",
              "description": "白色戀人的巧克力工廠，可以看餅乾製作，晚上有燈飾。",
              "map": "https://maps.app.goo.gl/v889i5BLuwqe4U2t8",
              "photo": "shiroi-koibito-park.jpg",
              "photoLabel": "景點照片"
            },
            {
              "name": "二條市場",
              "description": "早上來吃海鮮丼，大人吃得很滿足。",
              "map": "https://maps.app.goo.gl/CG8RF2g8qSqBEjVA9",
              "photo": "nijo-market.jpg",
              "photoLabel": "景點照片"
            }
          ]
        },
        {
          "type": "choice",
          "title": "雪場二選一",
          "options": [
            {
              "label": "A｜星野 Tomamu",
              "items": [
                {
                  "name": "星野 Tomamu 度假村 RISONARE",
                  "description": "全套房，房間大，館內有托兒，5 個月以上就能托。",
                  "map": "https://maps.app.goo.gl/1GM2Kk3UM8CYRVzw6",
                  "photo": "risonare-tomamu.jpg",
                  "photoLabel": "飯店照片"
                },
                {
                  "name": "Tomamu 滑雪場",
                  "description": "和飯店在同一個度假村裡。",
                  "map": "https://maps.app.goo.gl/t95jCRzYxvwDunND6",
                  "photo": "tomamu-ski.jpg",
                  "photoLabel": "雪場照片"
                },
                {
                  "name": "冰之村",
                  "description": "用冰蓋的小村子，有冰屋和冰滑梯。",
                  "map": "https://maps.app.goo.gl/wM3dZshxoJDZtYYk9",
                  "photo": "ice-village.jpg",
                  "photoLabel": "景點照片"
                },
                {
                  "name": "霧冰平台",
                  "description": "搭纜車上山頂，看整片結滿霜的樹。",
                  "map": "https://maps.app.goo.gl/Gyn6FYNvU9ayWLZL9",
                  "photo": "frost-terrace.jpg",
                  "photoLabel": "景點照片"
                }
              ],
              "notes": {
                "title": "需要留意",
                "body": "度假村比較孤立，出去吃飯不方便。\n兩歲還不能上滑雪學校，要 3 歲以上。\n冰之村只有晚上開，很冷。"
              }
            },
            {
              "label": "B｜二世谷柏悅",
              "items": [
                {
                  "name": "二世谷柏悅飯店",
                  "description": "在花園滑雪場旁。",
                  "map": "https://maps.app.goo.gl/z5DhD6PjZYiZYJNq9",
                  "photo": "park-hyatt-niseko.jpg",
                  "photoLabel": "飯店照片"
                },
                {
                  "name": "二世谷花園滑雪場",
                  "description": "有兒童俱樂部，收 12 個月到 4 歲，也有給小孩玩的室內運動區。",
                  "map": "https://maps.app.goo.gl/RcaJs66NSqEbs4qy8",
                  "photo": "hanazono-kids.jpg",
                  "photoLabel": "雪場照片"
                }
              ],
              "notes": {
                "title": "需要留意",
                "body": "托兒在隔壁的花園度假中心，不在飯店裡。\n旺季很快額滿，要盡早預約。\n多數活動要 3 歲以上。\n冬天從機場過去車程比較長。"
              }
            }
          ]
        },
        {
          "type": "notes",
          "title": "整條路線需要留意",
          "body": "移動距離長。\n托兒都要提早訂。\n天氣很冷，小孩的保暖要準備足夠。"
        }
      ]
    }
  ],
  "next": {
    "kicker": "NEXT STEP",
    "title": [
      "選好路線後",
      "我們再為您排日程"
    ],
    "body": "勾選您有興趣的路線、飯店和景點，傳給我們後，我們會依您的喜好安排日程。",
    "lineLabel": "加入 LINE 與我們聯繫",
    "lineHref": "#"
  }
};
