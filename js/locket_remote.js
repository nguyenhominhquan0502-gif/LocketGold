/**
 * =============================================================================
 *   🚀 LOCKET GOLD VIP - FIREBASE REMOTE CONFIG SCRIPT
 * =============================================================================
 */

let obj = {};
try {
  obj = JSON.parse($response.body || '{}');
} catch (e) {
  obj = {};
}

obj.entries = obj.entries || {};

// =============================================================================
// 📢 PHẦN 1: THÔNG BÁO POPUP KHI LÊN GOLD THÀNH CÔNG
// (Bạn có thể tự do sửa tiêu đề, lời nhắn và link ảnh tại đây)
// =============================================================================
const popupConfig = {
  "tag": "LOCKET GOLD",
  "tag_gradient": true,
  "tag_style": "gold_gradient",
  "title": "Mở khoá Locket Gold\n💛 thành công",
  "feature_set": [
    {
      "title": "Nhớ follow FB:\nNguyễn Hồ Minh Quân nhé!",
      "body": "Chúc bạn dùng Locket vui vẻ\nvà lưu giữ nhiều kỉ niệm đẹp.",
      "imageURL": "https://cdn.upanhlaylink.com/i/e2C7eRiD.jpg"
    }
  ],
  "primary_button_title": "Xong",
  "campaign": "locket_gold_welcome_v5",
  "start_at": "2020-01-01T00:00:00",
  "end_at": "3000-12-31T23:59:59",
  "use_local_time_zone": true
};

// =============================================================================
// 🖼️ PHẦN 2: CẤU HÌNH KHUNG TIỆN ÍCH WIDGET TỰ CHỌN (WIDGET FRAME)
// (Bạn có thể thay đổi link ảnh PNG khung viền trong suốt của bạn tại đây)
// =============================================================================
const widgetFrameConfig = {
  "uid": "custom_frame_itsduyah",
  "url": "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png", // Dán link ảnh khung viền PNG trong suốt của BẠN vào đây (để trống = không dùng khung)
  "placement": "above", // "below" (nằm dưới) hoặc "above" (nằm đè lên viền widget)
  "use_local_time_zone": true,
  "start_at": "2020-01-01T00:00:00",
  "end_at": "2099-12-31T23:59:59"
};

// =============================================================================
// 🏷️ PHẦN 3: DANH SÁCH THỨ TỰ CÁC NHÃN CAPTION TRÊN CAMERA (DYNAMIC CAPTIONS)
// (Mỗi dòng là 1 nhãn, bạn có thể thêm mới, xóa bớt hoặc đảo vị trí nhãn)
// =============================================================================
const overlayDynamicCaptions = [
  "itsduyah_vip",      // Nút 1: Tên cá nhân / Admin
  "itsduyah_web",      // Nút 2: Website / Kênh (Trước đây là itsduyah.COM)
  "itsdutah_gold",     // Nút 3: Locket Gold (Trước đây là LocketLAM)
  "itsduyah_quote",    // Nút 4: Slogan / Quote (Bug là tính năng)
  "standard",
  "poll",
  "color_palette",
  "review",
  "music",
  "location",
  "weather",
  "time",
  "streak",
  "star_sign",
  "party_time",
  "locket_count",
  "good_morning",
  "goodnight",
  "ootd",
  "miss_you",
  "custom",
  "phunu_2010",
  "halloween_2026"
];

// =============================================================================
// 🎨 PHẦN 3: CHI TIẾT CÁC NHÓM NHÃN DÁN ĐƯỢC TẠO RA (OVERLAY ITEMS)
// (Định nghĩa màu sắc Gradient, Icon Emoji, Text chữ cho từng nhãn dán)
// =============================================================================
const overlayItems = [
  {
    "section": "👑 Độc quyền itsduyah",
    "items": [
      // -----------------------------------------------------------------------
      // 👑 NÚT 1: TÊN BẠN / ADMIN
      // -----------------------------------------------------------------------
      {
        "overlay_id": "caption:itsduyah_vip",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0052D4",
              "#4364F7",
              "#6FB1FC"
            ]
          },
          "icon": {
            "data": "👑",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "itsduyah",
          "localized_text": {
            "en": "itsduyah",
            "vn": "itsduyah"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      // -----------------------------------------------------------------------
      // 🌐 NÚT 2: ĐÂY CHÍNH LÀ NÚT "itsduyah.COM" (Bạn sửa tên ở 'vn' và 'text')
      // -----------------------------------------------------------------------
      {
        "overlay_id": "caption:itsduyah_web",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#203A43",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "🌐",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "fb.com/itsduyah",
          "localized_text": {
            "en": "fb.com/itsduyah",
            "vn": "fb.com/itsduyah"
          },
          "text_color": "#00E5FF",
          "type": "static_content"
        }
      },
      // -----------------------------------------------------------------------
      // 💛 NÚT 3: ĐÂY CHÍNH LÀ NÚT "LocketLAM" (Bạn sửa tên ở 'vn' và 'text')
      // -----------------------------------------------------------------------
      {
        "overlay_id": "caption:dn_gold",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFD700",
              "#FFA500"
            ]
          },
          "icon": {
            "data": "💛",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "LOCKET GOLD",
          "localized_text": {
            "en": "LOCKET GOLD",
            "vn": "LOCKET GOLD"
          },
          "text_color": "#1A1A1A",
          "type": "static_content"
        }
      },
      // -----------------------------------------------------------------------
      // 🐳 NÚT 4: SLOGAN / QUOTE (Bug là tính năng)
      // -----------------------------------------------------------------------
      {
        "overlay_id": "caption:dn_quote",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0A192F",
              "#172A45",
              "#304D6D"
            ]
          },
          "icon": {
            "data": "🐳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bug là tính năng",
          "localized_text": {
            "en": "Bug là tính năng",
            "vn": "Bug là tính năng"
          },
          "text_color": "#64FFDA",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 General",
    "items": [
      {
        "overlay_id": "caption:standard",
        "source": "local",
        "caption": {
          "type": "standard"
        }
      },
      {
        "overlay_id": "caption:review",
        "source": "local",
        "caption": {
          "type": "review"
        }
      },
      {
        "overlay_id": "caption:music",
        "source": "local",
        "caption": {
          "type": "music"
        }
      },
      {
        "overlay_id": "caption:location",
        "source": "local",
        "caption": {
          "type": "location"
        }
      },
      {
        "overlay_id": "caption:weather",
        "source": "local",
        "caption": {
          "type": "weather"
        }
      },
      {
        "overlay_id": "caption:time",
        "source": "local",
        "caption": {
          "type": "time"
        }
      },
      {
        "overlay_id": "caption:streak",
        "source": "local",
        "caption": {
          "type": "streak"
        }
      },
      {
        "overlay_id": "caption:star_sign",
        "source": "local",
        "caption": {
          "type": "star_sign"
        }
      },
      {
        "overlay_id": "caption:poll",
        "source": "local",
        "caption": {
          "type": "poll"
        }
      },
      {
        "overlay_id": "caption:color_palette",
        "source": "local",
        "caption": {
          "type": "color_palette"
        }
      },
      {
        "overlay_id": "caption:locket_count",
        "source": "local",
        "caption": {
          "type": "locket_count"
        }
      }
    ]
  },
  {
    "section": "🎨 Holiday Caption",
    "items": [
      {
        "overlay_id": "caption:halloween_2026",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#150804",
              "#C8540D"
            ]
          },
          "icon": {
            "data": "🎃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Halloween",
          "localized_text": {
            "en": "Halloween",
            "vn": "Halloween"
          },
          "text_color": "#FFB182",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:autumn_2026",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFE0A0",
              "#F6A53A"
            ]
          },
          "icon": {
            "data": "🍂",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin chào Mùa Thu",
          "localized_text": {
            "en": "Xin chào Mùa Thu",
            "vn": "Xin chào Mùa Thu"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_eve_2026",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2FA85F",
              "#176B3A"
            ]
          },
          "icon": {
            "data": "🕯️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Giáng sinh an lành",
          "localized_text": {
            "en": "Giáng sinh an lành",
            "vn": "Giáng sinh an lành"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_day_2026",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E53935",
              "#A81818"
            ]
          },
          "icon": {
            "data": "🎄",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Giáng sinh an lành",
          "localized_text": {
            "en": "Giáng sinh an lành",
            "vn": "Giáng sinh an lành"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_eve_2026",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFC64B",
              "#FFEDBF"
            ]
          },
          "icon": {
            "data": "🥂",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin chào 2027!",
          "localized_text": {
            "en": "Xin chào 2027!",
            "vn": "Xin chào 2027!"
          },
          "text_color": "#643F00",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_day_2027",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3B00EC",
              "#823FFF"
            ]
          },
          "icon": {
            "data": "💫",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin chào 2027!",
          "localized_text": {
            "en": "Xin chào 2027!",
            "vn": "Xin chào 2027!"
          },
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_day_2027_alternate",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF0062",
              "#FF783F"
            ]
          },
          "max_lines": 1,
          "text": "2027",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Decorative by Locket",
    "items": [
      {
        "overlay_id": "caption:toi_nho_em",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFFFFF",
              "#6D9EEB"
            ]
          },
          "max_lines": 1,
          "text": "보고 싶어 🥺",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:party_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#5EFFF5",
              "#FCFF57"
            ]
          },
          "icon": {
            "data": "🪩",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Party Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:good_morning",
        "source": "remote",
        "daily_start_hour": 5,
        "daily_end_hour": 10,
        "caption": {
          "background": {
            "colors": [
              "#EF7402",
              "#EABF0F"
            ]
          },
          "icon": {
            "data": "☀️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Good morning",
          "text_color": "#FFFFFFE5",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:goodnight",
        "source": "remote",
        "daily_start_hour": 19.5,
        "daily_end_hour": 24,
        "caption": {
          "background": {
            "colors": [
              "#370C6F",
              "#575CD4"
            ]
          },
          "icon": {
            "data": "🌙",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Goodnight",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ootd",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFFFFF",
              "#DBDBDB"
            ]
          },
          "icon": {
            "data": "🕶",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "OOTD",
          "text_color": "#101010E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:miss_you",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EC0C00",
              "#FF493F"
            ]
          },
          "icon": {
            "data": "🥰",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Miss you",
          "text_color": "#FFFFFFDB",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Decorative by itsduyah",
    "items": [
      {
        "overlay_id": "caption:itsduyah",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#B8E7FF",
              "#A8F5D0",
              "#DCCBFF"
            ]
          },
          "max_lines": 1,
          "text": "💻 itsduyah",
          "text_color": "#183153",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:feeling_cute",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F8BBD0",
              "#E91E63"
            ]
          },
          "icon": {
            "data": "🌷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Feeling Cute",
          "localized_text": {
            "en": "Feeling Cute",
            "vn": "Cảm thấy dthw"
          },
          "text_color": "#FFFFFFE5",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFD6A5",
              "#FFF1A8",
              "#FFC4D6"
            ]
          },
          "max_lines": 1,
          "text": "Cu 🐎",
          "text_color": "#633B24",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:wedding_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFE4E1",
              "#E73C7E"
            ]
          },
          "icon": {
            "data": "💍",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Wedding Time!",
          "localized_text": {
            "en": "Wedding Time!",
            "vn": "Đám cưới nè!"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cam_thay_hanh_phuc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EC407A",
              "#F8BBD0"
            ]
          },
          "icon": {
            "data": "🇻🇳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cảm thấy hạnh phúc",
          "localized_text": {
            "en": "Feeling Happy",
            "vn": "Cảm thấy hạnh phúc"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:coffee_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4E342E",
              "#8D6E63"
            ]
          },
          "icon": {
            "data": "☕",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Coffee Time!",
          "localized_text": {
            "en": "Coffee Time!",
            "vn": "Giờ uống cà phê!"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:snake_vibes",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2E7D32",
              "#66BB6A"
            ]
          },
          "icon": {
            "data": "🐍",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Snake Vibes",
          "localized_text": {
            "en": "Snake Vibes",
            "vn": "Chất rắn"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mixue_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFF9C4",
              "#F8BBD0"
            ]
          },
          "icon": {
            "data": "🍦",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mixue Time!",
          "localized_text": {
            "en": "Mixue Time!",
            "vn": "Giờ Mixue!"
          },
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:locket_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#ECEFF1",
              "#B3E5FC"
            ]
          },
          "icon": {
            "data": "📷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Locket Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cinema_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1A237E",
              "#455A64"
            ]
          },
          "icon": {
            "data": "🎬",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cinema Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dating_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E91E63",
              "#F44336"
            ]
          },
          "icon": {
            "data": "💕",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Dating Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:graduation_day",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1A237E",
              "#283593"
            ]
          },
          "icon": {
            "data": "🎓",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Happy Graduation Day!",
          "localized_text": {
            "en": "Happy Graduation Day!",
            "vn": "Chúc mừng tốt nghiệp!"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:shopping_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#B3E5FC",
              "#FFFFFF"
            ]
          },
          "icon": {
            "data": "🛍️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Shopping Time!",
          "localized_text": {
            "en": "Shopping Time!",
            "vn": "Giờ mua sắm!"
          },
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dinner_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFCCBC",
              "#FF8A80"
            ]
          },
          "icon": {
            "data": "🍽️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Dinner Time!",
          "localized_text": {
            "en": "Dinner Time!",
            "vn": "Giờ ăn tối!"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chilling_time",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E1BEE7",
              "#F8BBD0"
            ]
          },
          "icon": {
            "data": "🌴",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chilling Time!",
          "localized_text": {
            "en": "Chilling Time!",
            "vn": "Giờ thư giãn!"
          },
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Độc lạ",
    "items": [
      {
        "overlay_id": "caption:xin_vinh_biet_cu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#414345"
            ]
          },
          "icon": {
            "data": "🕯️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin vĩnh biệt cụ",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chay_ngay_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D31027",
              "#EA384D"
            ]
          },
          "icon": {
            "data": "🏃💨",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chạy ngay đi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#56AB2F",
              "#A8E063"
            ]
          },
          "icon": {
            "data": "🥔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cứ từ từ khoai sẽ nhừ",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:kiem_tra_nhan_pham",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#654EA3",
              "#EAAFC8"
            ]
          },
          "icon": {
            "data": "🎲",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Kiểm tra nhân phẩm",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doc_so_tai_khoan",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1E90FF",
              "#00D4FF"
            ]
          },
          "icon": {
            "data": "💳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "đọc số tài khoản",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_so_thi_di_ve",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#B71C1C",
              "#FF5722"
            ]
          },
          "icon": {
            "data": "🏃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "ai sợ thì đi về",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:con_cai_nit",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D7CCC8",
              "#8D6E63"
            ]
          },
          "icon": {
            "data": "🧶",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "còn cái nịt",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:canh_bao_co_hat",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#9C27B0",
              "#E91E63"
            ]
          },
          "icon": {
            "data": "🎤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "cảnh báo có hát",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:than_chua_ma_don",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#607D8B",
              "#37474F"
            ]
          },
          "icon": {
            "data": "😔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Thân chưa mà dỡn",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_muon",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E91E63",
              "#F44336"
            ]
          },
          "icon": {
            "data": "🤔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ai mượn?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hay_ra_de_qua_a",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFF59D",
              "#80DEEA"
            ]
          },
          "icon": {
            "data": "🥺",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hay ra dẻ quá à!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:giam_suc_manh_con_tuong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4CAF50",
              "#00BCD4"
            ]
          },
          "icon": {
            "data": "🎮",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Giảm sức mạnh con tướng",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_co_qua_hai_oi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFB74D",
              "#F8BBD0"
            ]
          },
          "icon": {
            "data": "😭",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mắc cỡ quá hai ơi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:minh_la_lop",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#263238",
              "#455A64"
            ]
          },
          "icon": {
            "data": "🛞",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mình là lốp",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dep_trai_co_gi_sai",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF5722",
              "#FFC107"
            ]
          },
          "icon": {
            "data": "😎",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đẹp trai có gì sai",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mong_ton_hoa_sen",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D8B4E2",
              "#F8BBD0"
            ]
          },
          "icon": {
            "data": "🪷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mong tôn hoa sen thấy cảnh này",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dam_nhau_khong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E53935",
              "#FF7043"
            ]
          },
          "icon": {
            "data": "🥊",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "đấm nhau không",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:sieu_cap_ba_khi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EC407A",
              "#F44336"
            ]
          },
          "icon": {
            "data": "🐉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "siêu cấp bá khí",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:du_an_ma",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#263238",
              "#455A64"
            ]
          },
          "icon": {
            "data": "👻",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "dự án ma",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doi_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF5F6D",
              "#FFC371"
            ]
          },
          "icon": {
            "data": "😤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Dỗi rồi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dang_ban_tuong_tu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1A2980",
              "#26D0CE"
            ]
          },
          "icon": {
            "data": "💭",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đang bận tương tư",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mo_hon_nhung_tam_hien",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFB75E",
              "#ED8F03"
            ]
          },
          "icon": {
            "data": "🐤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mỏ hỗn nhưng tâm hiền",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:muon_duoc_om",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FECFEF"
            ]
          },
          "icon": {
            "data": "🫂",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Muốn được ôm",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Trend TikTok",
    "items": [
      {
        "overlay_id": "caption:hoi_chieu_troi_mua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#546E7A",
              "#263238"
            ]
          },
          "icon": {
            "data": "🌧️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hồi chiều trời mưa...",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:con_vien_la_lan",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#12C2E9",
              "#F64F59"
            ]
          },
          "icon": {
            "data": "🍂",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "côn viên lá làn",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyet_doi_khong_nghe",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF416C",
              "#FF4B2B"
            ]
          },
          "icon": {
            "data": "🙉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tuyệt đối không nghe",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:flex_den_hoi_tho_cuoi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7971E",
              "#FFD200"
            ]
          },
          "icon": {
            "data": "💎",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Flex đến hơi thở cuối",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:overthinking_vai_chuong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2C3E50",
              "#4CA1AF"
            ]
          },
          "icon": {
            "data": "🤯",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Overthinking vai chưởng",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chan_bo_may_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#870000",
              "#190A05"
            ]
          },
          "icon": {
            "data": "🙄",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chan bố mày đi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:oach_xa_lach",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#11998E",
              "#38EF7D"
            ]
          },
          "icon": {
            "data": "🥬",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "oách xà lách",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ua_alo",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#8E2DE2",
              "#4A00E0"
            ]
          },
          "icon": {
            "data": "📞",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ủa alo",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ke_chuyen_nghe_choi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#8A2387",
              "#E94057"
            ]
          },
          "icon": {
            "data": "🍿",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Kể chuyện nghe chơi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hom_nay_toi_buon",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#141E30",
              "#243B55"
            ]
          },
          "icon": {
            "data": "🥀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "hôm nay tôi buồn",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xinh_dep_tuyet_voi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FC5C7D",
              "#6A82FB"
            ]
          },
          "icon": {
            "data": "💅",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xinh đẹp tuyệt vời",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tram_cam_nhe",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1F1C2C",
              "#928DAB"
            ]
          },
          "icon": {
            "data": "🫠",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trầm cảm nhẹ",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chua_du_wow",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF5349",
              "#EB0C00"
            ]
          },
          "icon": {
            "data": "⭐",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chưa đủ wow",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:boc_trung_sit_rit",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#9C27B0",
              "#7B1FA2"
            ]
          },
          "icon": {
            "data": "🎁",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bóc trúng sít rịt",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hen_lam_moi_xui_duoc_vay_a",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00BCD4",
              "#0097A7"
            ]
          },
          "icon": {
            "data": "😅",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hèn lắm mới xui được vậy á",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ra_duong_ne_moi_anh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2196F3",
              "#1976D2"
            ]
          },
          "icon": {
            "data": "👤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ra đường nể mỗi anh",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cung_cung_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFC107",
              "#FFA000"
            ]
          },
          "icon": {
            "data": "🚀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cũng cứng đi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyet_doi_dien_anh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#455A64",
              "#263238"
            ]
          },
          "icon": {
            "data": "📷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tuyệt đối điện ảnh",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:du_ba_khi_chua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF5722",
              "#E64A19"
            ]
          },
          "icon": {
            "data": "⚡",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đủ bá khí chưa",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ua_alo",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#9C27B0",
              "#7B1FA2"
            ]
          },
          "icon": {
            "data": "❓",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ủa alo?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cai_gi_vay_troi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F44336",
              "#D32F2F"
            ]
          },
          "icon": {
            "data": "❗",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cái gì vậy trời",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nay_la_het_cuu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#607D8B",
              "#455A64"
            ]
          },
          "icon": {
            "data": "❌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Này là hết cứu",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:qua_la_dien_anh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#26A69A",
              "#00897B"
            ]
          },
          "icon": {
            "data": "📷",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Quá là điện ảnh",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "Gen Z Life 🩻",
    "items": [
      {
        "overlay_id": "caption:hao_han",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#114357",
              "#F29492"
            ]
          },
          "icon": {
            "data": "🗡️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hảo hán",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cam_lanh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2193B0",
              "#6DD5ED"
            ]
          },
          "icon": {
            "data": "🤧",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cảm lạnh",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bat_luc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2C3E50",
              "#3498DB"
            ]
          },
          "icon": {
            "data": "🏳️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bất lực",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_lui_duoc_chua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F6D365",
              "#FDA085"
            ]
          },
          "icon": {
            "data": "🥺",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xin lũi được chưa",
          "text_color": "#000000",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:rot_nuoc_mat",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1CB5E0",
              "#000046"
            ]
          },
          "icon": {
            "data": "😭",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Rớt nước mắt",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:guc_nga",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3A1C71",
              "#D76D77"
            ]
          },
          "icon": {
            "data": "📉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Gục ngã",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tien_dinh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#C33764",
              "#1D2671"
            ]
          },
          "icon": {
            "data": "🌪️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tiền đình",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:che_manh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF4E50",
              "#F9D423"
            ]
          },
          "icon": {
            "data": "👎",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chê mạnh",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xinh_gai_an_phim_1",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F77062",
              "#FE5196"
            ]
          },
          "icon": {
            "data": "💅",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Xinh gái ấn phím 1",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:di_lam_vi_dam_me",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FDC830",
              "#F37335"
            ]
          },
          "icon": {
            "data": "🤡",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đi làm vì đam mê",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Meme vui nhộn",
    "items": [
      {
        "overlay_id": "caption:cuoi_xiu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFEB3B",
              "#FF9800"
            ]
          },
          "icon": {
            "data": "😎",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cười xỉu",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toang_that_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F44336",
              "#B71C1C"
            ]
          },
          "icon": {
            "data": "🐉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Toang thật rồi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toi_roi_toi_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#673AB7",
              "#512DA8"
            ]
          },
          "icon": {
            "data": "❗",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tới rồi tới rồi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_the_tin_noi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00BCD4",
              "#0097A7"
            ]
          },
          "icon": {
            "data": "❓",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Không thể tin nổi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Đời sống",
    "items": [
      {
        "overlay_id": "caption:ngay_moi_vui_ve",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4CAF50",
              "#2E7D32"
            ]
          },
          "icon": {
            "data": "☀️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngày mới vui vẻ",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngu_ngon",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3F51B5",
              "#1A237E"
            ]
          },
          "icon": {
            "data": "🌙",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngủ ngon",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_com_chua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9800",
              "#F57C00"
            ]
          },
          "icon": {
            "data": "🍽️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ăn cơm chưa?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:di_choi_khong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E91E63",
              "#C2185B"
            ]
          },
          "icon": {
            "data": "✈️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đi chơi không?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Gen Z Slay",
    "items": [
      {
        "overlay_id": "caption:tinh_hoa_hoi_tu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFD700",
              "#FF8C00"
            ]
          },
          "icon": {
            "data": "✨",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tinh hoa hội tụ",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phu_tinh_khong_phu_ban",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#8E2DE2",
              "#4A00E0"
            ]
          },
          "icon": {
            "data": "🕶️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Phụ tình không phụ bản",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngoan_xinh_yeu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFAFBD",
              "#FFC3A0"
            ]
          },
          "icon": {
            "data": "🌸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngoan xinh yêu của ai?",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nhin_la_biet_uy_tin",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2980B9",
              "#2C3E50"
            ]
          },
          "icon": {
            "data": "👌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Nhìn là biết uy tín",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Bất ổn & Khó đỡ",
    "items": [
      {
        "overlay_id": "caption:luon_vui_tuoi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00F2FE",
              "#4FACFE"
            ]
          },
          "icon": {
            "data": "🤡",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Luôn vui tươi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bat_on_that_su",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#636363",
              "#A2AB58"
            ]
          },
          "icon": {
            "data": "🫠",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bất ổn thật sự",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_cam_xuc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#434343",
              "#000000"
            ]
          },
          "icon": {
            "data": "🗿",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Không cảm xúc",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phu_huynh_dung_xem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF0844",
              "#FFB199"
            ]
          },
          "icon": {
            "data": "🙈",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Phụ huynh đừng xem",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Check VAR & Hóng hớt",
    "items": [
      {
        "overlay_id": "caption:check_var",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#11998E",
              "#38EF7D"
            ]
          },
          "icon": {
            "data": "📺",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Check VAR liền",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:qua_nhieu_su_de_thuong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F38181",
              "#FCE38A"
            ]
          },
          "icon": {
            "data": "🎀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Quá nhiều sự dễ thương",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_bay_tinh_yeu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EE9CA7",
              "#FFDDE1"
            ]
          },
          "icon": {
            "data": "💘",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Mắc bẫy tình yêu",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:song_gio_phu_doi_trai",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3A1C71",
              "#D76D77"
            ]
          },
          "icon": {
            "data": "🌪️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Sóng gió phủ đời trai",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 Góc Deadline & Đi Làm",
    "items": [
      {
        "overlay_id": "caption:deadline_ruot",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#ED213A",
              "#93291E"
            ]
          },
          "icon": {
            "data": "🔥",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Deadline dí tụt quần",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tien_dau_ma_tieu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#11998E",
              "#38EF7D"
            ]
          },
          "icon": {
            "data": "💸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tiền đâu mà tiêu",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nghien_cuu_khoa_hoc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "☕",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cần nạp cafein gấp",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🔥 Trend Gen Z 2026",
    "items": [
      {
        "overlay_id": "caption:chill_phet",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#A8EDEA",
              "#FED6E3"
            ]
          },
          "icon": {
            "data": "😌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chill phết",
          "text_color": "#2D3436",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngau_hung",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FAD0C4"
            ]
          },
          "icon": {
            "data": "🎲",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngẫu hứng thôi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bao_la_dep",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F093FB",
              "#F5576C"
            ]
          },
          "icon": {
            "data": "💃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Báo là đẹp",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_noi_nhieu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#414345"
            ]
          },
          "icon": {
            "data": "🤐",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Không nói nhiều",
          "text_color": "#00F5A0",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:song_ao_vua_vua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#667EEA",
              "#764BA2"
            ]
          },
          "icon": {
            "data": "📸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Sống ảo vừa vừa",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:het_nuoc_cham",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7971E",
              "#FFD200"
            ]
          },
          "icon": {
            "data": "🤌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hết nước chấm",
          "text_color": "#3E2723",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:on_gia_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#56CCF2",
              "#2F80ED"
            ]
          },
          "icon": {
            "data": "👍",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ổn áp rồi nha",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:la_chinh_toi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1D976C",
              "#93F9B9"
            ]
          },
          "icon": {
            "data": "🪞",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Là chính tôi",
          "text_color": "#103B2A",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💔 Tâm trạng & Drama",
    "items": [
      {
        "overlay_id": "caption:ngu_di_cho_do_tui",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "🛌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ngủ đi cho đỡ tủi",
          "text_color": "#CFE8FF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khoc_tieng_may",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#4B79A1",
              "#283E51"
            ]
          },
          "icon": {
            "data": "😢",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Khóc tiếng Mán",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tim_vo_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#CB2D3E",
              "#EF473A"
            ]
          },
          "icon": {
            "data": "💔",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tim vỡ rồi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_ai_hieu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#606C88",
              "#3F4C6B"
            ]
          },
          "icon": {
            "data": "🌫️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Không ai hiểu",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:buon_nhe_thoi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#BDC3C7",
              "#2C3E50"
            ]
          },
          "icon": {
            "data": "🫧",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Buồn nhẹ thôi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:drama_queen",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#8E0E00",
              "#1F1C18"
            ]
          },
          "icon": {
            "data": "👑",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Drama queen",
          "text_color": "#FFD700",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:im_lang_la_vang",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#C9D6FF",
              "#E2E2E2"
            ]
          },
          "icon": {
            "data": "🤫",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Im lặng là vàng",
          "text_color": "#333333",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🍜 Ăn Uống & Cà Phê",
    "items": [
      {
        "overlay_id": "caption:doi_bung_qua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF512F",
              "#F09819"
            ]
          },
          "icon": {
            "data": "🤤",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đói bụng quá",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tra_sua_cuu_roi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#E0C3FC",
              "#8EC5FC"
            ]
          },
          "icon": {
            "data": "🧋",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Trà sữa cứu rỗi",
          "text_color": "#2D2A4A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cafe_muoi_ban",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#3E2723",
              "#A1887F"
            ]
          },
          "icon": {
            "data": "☕",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cà phê muối bạn ơi",
          "text_color": "#FFF3E0",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_gi_cung_duoc",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F2994A",
              "#F2C94C"
            ]
          },
          "icon": {
            "data": "🍜",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ăn gì cũng được",
          "text_color": "#4A2C00",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bun_bo_hue_tinh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D31027",
              "#FF8008"
            ]
          },
          "icon": {
            "data": "🌶️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bún bò Huế tình",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nhau_nhet_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7B733",
              "#FC4A1A"
            ]
          },
          "icon": {
            "data": "🍻",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Nhậu nhẹt đi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:com_tam_sang",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFECD2",
              "#FCB69F"
            ]
          },
          "icon": {
            "data": "🍚",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cơm tấm sáng sớm",
          "text_color": "#5D3A1A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:banh_mi_thong_thai",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FDFC47",
              "#24FE41"
            ]
          },
          "icon": {
            "data": "🥖",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bánh mì thong thả",
          "text_color": "#1B3A1B",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💼 Dân Văn Phòng & Dev",
    "items": [
      {
        "overlay_id": "caption:chay_deadline",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F85032",
              "#E73827"
            ]
          },
          "icon": {
            "data": "🏃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Chạy deadline",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:code_chay_la_tot",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F0C29",
              "#302B63",
              "#24243E"
            ]
          },
          "icon": {
            "data": "💻",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Code chạy là tốt",
          "text_color": "#00FF9C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:lai_bug_nua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#134E5E",
              "#71B280"
            ]
          },
          "icon": {
            "data": "🐛",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Lại bug nữa rồi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:push_force_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#141E30",
              "#243B55"
            ]
          },
          "icon": {
            "data": "🚀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Push force đi",
          "text_color": "#FF6B6B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hop_hanh_tung_ngay",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#757F9A",
              "#D7DDE8"
            ]
          },
          "icon": {
            "data": "📅",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Họp hành từng ngày",
          "text_color": "#1F2937",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_com_van_phong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFE259",
              "#FFA751"
            ]
          },
          "icon": {
            "data": "🍱",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cơm văn phòng",
          "text_color": "#4A2C00",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tang_ca_khong_luong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#1E3C72",
              "#2A5298"
            ]
          },
          "icon": {
            "data": "🌃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Tăng ca không lương",
          "text_color": "#FFD54F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_deploy_thu_sau",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#000000",
              "#434343"
            ]
          },
          "icon": {
            "data": "🚫",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Không deploy thứ 6",
          "text_color": "#FF3B30",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💖 Yêu Đương & Crush",
    "items": [
      {
        "overlay_id": "caption:crush_da_seen",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9A9E",
              "#FECFEF"
            ]
          },
          "icon": {
            "data": "👀",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Crush đã seen",
          "text_color": "#7A1F3D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tha_tim_cai_nao",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF6FD8",
              "#3813C2"
            ]
          },
          "icon": {
            "data": "💗",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Thả tim cái nào",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nho_nguoi_ta_qua",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FBC2EB",
              "#A6C1EE"
            ]
          },
          "icon": {
            "data": "🥹",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Nhớ người ta quá",
          "text_color": "#3B2A5A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:yeu_nhau_di",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF0844",
              "#FFB199"
            ]
          },
          "icon": {
            "data": "💞",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Yêu nhau đi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ghen_roi_do",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F5576C",
              "#F093FB"
            ]
          },
          "icon": {
            "data": "😒",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ghen rồi đó",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:anh_nang_cua_em",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F9D423",
              "#FF4E50"
            ]
          },
          "icon": {
            "data": "🌻",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Ánh nắng của em",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_don_nhung_on",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#232526",
              "#0F2027"
            ]
          },
          "icon": {
            "data": "🌙",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cô đơn nhưng ổn",
          "text_color": "#B8C6DB",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌈 Neon & Pastel Vibes",
    "items": [
      {
        "overlay_id": "caption:neon_xanh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#000000",
              "#0F3443"
            ]
          },
          "icon": {
            "data": "⚡",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Neon Night",
          "text_color": "#39FF14",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:neon_hong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#12002F",
              "#6A0572"
            ]
          },
          "icon": {
            "data": "🦩",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hồng Cực Đỉnh",
          "text_color": "#FF2FD0",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:pastel_kem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFDEE9",
              "#B5FFFC"
            ]
          },
          "icon": {
            "data": "🍓",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Kem Dâu Ngọt",
          "text_color": "#6B2D5C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:pastel_bac_ha",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#D4FC79",
              "#96E6A1"
            ]
          },
          "icon": {
            "data": "🍃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Bạc Hà Mát Lạnh",
          "text_color": "#1F4D2B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cau_vong",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF0000",
              "#FFA500",
              "#FFFF00",
              "#00C853",
              "#2979FF",
              "#8E24AA"
            ]
          },
          "icon": {
            "data": "🌈",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cầu Vồng Nè",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hoang_hon",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF512F",
              "#DD2476",
              "#4A00E0"
            ]
          },
          "icon": {
            "data": "🌇",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Hoàng Hôn Tím",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:oceanic",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00C6FF",
              "#0072FF"
            ]
          },
          "icon": {
            "data": "🌊",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Biển Xanh Thẳm",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:aurora",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00C9FF",
              "#92FE9D",
              "#A18CD1"
            ]
          },
          "icon": {
            "data": "🌌",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cực Quang",
          "text_color": "#0B1F3A",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎮 Game & Anime",
    "items": [
      {
        "overlay_id": "caption:afk_xiu",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#203A43",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "🎧",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "AFK xíu",
          "text_color": "#7DF9FF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:lag_qua_troi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#C31432",
              "#240B36"
            ]
          },
          "icon": {
            "data": "📶",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Lag quá trời",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dai_gia_nap_the",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F7971E",
              "#FFD200"
            ]
          },
          "icon": {
            "data": "💳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đại gia nạp thẻ",
          "text_color": "#3E2723",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:main_chinh_nhan_vat",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#667EEA",
              "#F093FB"
            ]
          },
          "icon": {
            "data": "🌟",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Main nhân vật chính",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:sieu_nhan_gao",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#EB3349",
              "#F45C43"
            ]
          },
          "icon": {
            "data": "🦸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Siêu nhân gạo",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:senpai_notice_me",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FFC3E1",
              "#FF6FB5"
            ]
          },
          "icon": {
            "data": "🌸",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Senpai notice me",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gg_ez",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#F2C94C",
              "#F2994A"
            ]
          },
          "icon": {
            "data": "🏆",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "GG EZ",
          "text_color": "#2B1B00",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🏖️ Du Lịch & Cuối Tuần",
    "items": [
      {
        "overlay_id": "caption:di_phuot_thoi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#56AB2F",
              "#A8E063"
            ]
          },
          "icon": {
            "data": "🏍️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đi phượt thôi",
          "text_color": "#12361A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bien_goi_ten_toi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#2BC0E4",
              "#EAECC6"
            ]
          },
          "icon": {
            "data": "🏖️",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Biển gọi tên tôi",
          "text_color": "#08334A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:da_lat_se_lanh",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#134E5E",
              "#71B280"
            ]
          },
          "icon": {
            "data": "🌲",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Đà Lạt se lạnh",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cuoi_tuan_vui_ve",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#FF9966",
              "#FF5E62"
            ]
          },
          "icon": {
            "data": "🎉",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Cuối tuần vui vẻ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nghi_le_thoi",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#00B4DB",
              "#0083B0"
            ]
          },
          "icon": {
            "data": "🧳",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Nghỉ lễ thôi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:sai_gon_dem",
        "source": "remote",
        "caption": {
          "background": {
            "colors": [
              "#0F2027",
              "#2C5364"
            ]
          },
          "icon": {
            "data": "🌃",
            "type": "emoji"
          },
          "max_lines": 1,
          "text": "Sài Gòn về đêm",
          "text_color": "#FFD54F",
          "type": "static_content"
        }
      }
    ]
  }
];

// =============================================================================
// ⚡ PHẦN 4: TOÀN BỘ CẤU HÌNH HỆ THỐNG MỞ KHÓA TÍNH NĂNG GOLD
// =============================================================================
const remoteEntries = {
  "feature_gates": JSON.stringify({
    "holiday_filters": "enabled",
    "holiday_filter": "enabled",
    "camera_filter": "enabled",
    "camera_filters": "enabled",
    "filters": "enabled",
    "camera_filter_sheet": "enabled",
    "camera_filters_sheet": "enabled",
    "camera_filter_picker": "enabled",
    "camera_timer": "enabled",
    "photo_timer": "enabled",
    "camera_countdown": "enabled",
    "camera_timer_button": "enabled",
    "camera_zoom_button": "disabled",
    "ultra_wide_camera": "enabled",
    "camera_ultra_wide": "enabled",
    "camera_theme": "enabled",
    "camera_themes": "enabled",
    "camera_themes_config": "enabled",
    "camera_theme_sheet": "enabled",
    "camera_themes_sheet": "enabled",
    "camera_theme_picker": "enabled",
    "camera_color": "enabled",
    "camera_colors": "enabled",
    "custom_widget_frames": "enabled",
    "widget_frames": "enabled",
    "widget_frame": "enabled",
    "frames": "enabled",
    "ai_filter": "enabled",
    "ai_filters": "enabled",
    "ai_camera_filter": "enabled",
    "ai_moments": "enabled",
    "ai_moment": "enabled",
    "ai_generation": "enabled",
    "ai_camera_mode": "enabled",
    "ai_styles": "enabled",
    "locket_ai": "enabled",
    "locket_ai_generation": "enabled",
    "unblur_moments": "enabled",
    "unblur_photos": "enabled",
    "view_gold_photos": "enabled",
    "view_ai_photos": "enabled",
    "gold_moments_viewing": "enabled",
    "gold_moments": "enabled",
    "exclusive_moments": "enabled",
    "app_icon_picker": "enabled",
    "app_icons": "enabled",
    "camera_roll": "enabled",
    "locket_views": "enabled",
    "long_captions": "enabled",
    "longer_video": "enabled",
    "unlimited_friends": "enabled",
    "priority_support": "enabled",
    "profile_badge": "enabled",
    "remove_ads": "enabled",
    "video": "enabled",
    "streak_recovery": "enabled"
  }),
  "upsell_features": JSON.stringify({
    "app_icon_picker": true,
    "camera_roll": true,
    "camera_theme": true,
    "camera_themes": true,
    "camera_color": true,
    "locket_views": true,
    "remove_ads": true,
    "custom_widget_frames": true,
    "widget_frames": true,
    "camera_filter": true,
    "camera_filters": true,
    "filters": true,
    "holiday_filter": true,
    "holiday_filters": true
  }),
  "paywall_presentation_config": "{\"uid\":\"paywall_disabled\",\"onboarding\":false,\"after_sent_moment\":false,\"on_foreground\":false,\"interval\":0,\"profile_banner\":false}",
  "profile_badge_visible": "true",
  "beta_features_enabled": "true",
  "camera_filters_enabled": "true",
  "camera_filter_enabled": "true",
  "camera_filter_sheet_enabled": "true",
  "camera_filter_picker_enabled": "true",
  "holiday_filters_enabled": "true",
  "holiday_filters_free": "true",
  "camera_theme_enabled": "true",
  "camera_themes_enabled": "true",
  "camera_theme_sheet_enabled": "true",
  "camera_theme_picker_enabled": "true",
  "camera_color_enabled": "true",
  "camera_colors_enabled": "true",
  "custom_widget_frames_enabled": "true",
  "widget_frames_enabled": "true",
  "widget_frame_enabled": "true",
  "widget_frames": "true",
  "app_icon_picker_enabled": "true",
  "app_icons_enabled": "true",
  "allows_custom_filters": "true",
  "camera_themes": "[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]",
  "camera_themes_config": "{\"enabled\":true,\"themes\":[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]}",
  "camera_theme_config": "{\"enabled\":true,\"themes\":[\"sakura\",\"snowflake\",\"sunset\",\"surfboard\",\"ootd\"]}",
  "link_caption_link_enabled": "true",
  "music_caption_enabled": "true",
  "music_caption_song_preview_enabled": "true",
  "unsend_message_enabled": "true",
  "lunar_new_year_app_icon_enabled": "true",
  "year_of_the_horse_icon_enabled": "true",
  "settings_instagram_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "settings_tiktok_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "settings_twitter_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "help_center_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "safety_center_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "parent_center_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "rewarded_referral_rule_url": "https://github.com/nguyenhominhquan0502-gif/LocketGold",
  "history_ads_mode": "off",
  "history_ads_prefetch_count": "0",
  "history_ads_prefetch_immediate": "false",
  "history_ads_prefetch_reroute": "false",
  "history_ads_dynamic_insertion": "false",
  "history_ads_refresh_prefetch_on_foreground": "false",
  "history_ads_floor_price": "0",
  "history_ads_floor_price_att": "0",
  "history_ad_log_displayed_on_background": "false",
  "history_ads_debug_menu": "false",
  "sentry_sample_rate": "0",
  "sentry_network_tracing": "false",
  "sentry_performance_tracking": "false",
  "sentry_trace_sample_rate": "0",
  "sentry_profiles_sample_rate": "0",
  "camera": JSON.stringify({
    "gold_max_duration": 60, "goldMaxDuration": 60, "max_duration": 60, "maxDuration": 60,
    "ultra_wide": true, "ultraWide": true, "ultra_wide_enabled": true, "ultraWideEnabled": true,
    "wide_camera_enabled": true, "wideCameraEnabled": true, "zoom_enabled": true,
    "zoom_levels": [0.5, 1], "zoomLevels": [0.5, 1], "zoom_options": [0.5, 1], "zoomOptions": [0.5, 1],
    "volume_button": true, "volumeButton": true, "flash_button": true, "telephoto": true,
    "timer_enabled": true, "camera_timer_enabled": true, "photo_timer_enabled": true,
    "capture_timer_enabled": true, "countdown_enabled": true,
    "timer_button": true, "timerButton": true, "show_timer_button": true, "showTimerButton": true,
    "camera_timer_button_enabled": true, "cameraTimerButtonEnabled": true,
    "zoom_button": false, "zoomButton": false, "show_zoom_button": false, "showZoomButton": false,
    "zoom_selector_enabled": false, "zoomSelectorEnabled": false,
    "timer_options": [3, 5, 10], "timerOptions": [3, 5, 10],
    "countdown_options": [3, 5, 10], "countdownOptions": [3, 5, 10],
    "srgb": true, "lanczos": true, "quality_mbps": 2.5, "qualityMbps": 2.5
  }),
  "camera_roll": "{\"gold_max_duration\":60,\"goldMaxDuration\":60,\"video_max_duration\":60,\"videoMaxDuration\":60,\"max_duration\":60,\"maxDuration\":60,\"trim_max_duration\":60,\"trimMaxDuration\":60,\"camera_roll_max_duration\":60,\"max_file_size\":104857600,\"max_upload_bytes\":104857600,\"max_size_bytes\":104857600,\"quality_mbps\":0.9,\"qualityMbps\":0.9,\"flash_button\":true}",
  "live_photos": "{\"capture\":true,\"viewing\":true,\"catch_up\":true,\"widget_looping_mode\":\"never\"}",
  "ai_filters_enabled": "true",
  "ai_filters_free": "true",
  "all_filters_free": "true",
  "free_filters_enabled": "true",
  "unlocked_filters": "true",
  "sheet_filters_selectable": "true",
  "camera_filter_sheet_selection_enabled": "true",
  "dismiss_filter_sheet_on_select": "true",
  "filter_selection_enabled": "true",
  "camera_filter_enabled": "true",
  "camera_timer_enabled": "true",
  "camera_timer_button_enabled": "true",
  "timer_button_enabled": "true",
  "show_timer_button": "true",
  "photo_timer_button_enabled": "true",
  "photo_timer_enabled": "true",
  "capture_timer_enabled": "true",
  "countdown_enabled": "true",
  "ultra_wide_enabled": "true",
  "ultraWideEnabled": "true",
  "camera_ultra_wide_enabled": "true",
  "camera_zoom_levels": "[0.5,1]",
  "camera_zoom_options": "[0.5,1]",
  "camera_zoom_button_enabled": "false",
  "zoom_button_enabled": "false",
  "show_zoom_button": "false",
  "zoom_selector_enabled": "false",
  "camera_timer_options": "[3,5,10]",
  "photo_timer_options": "[3,5,10]",
  "gold_active": "true",
  "gold_user": "true",
  "is_gold_user": "true",
  "user_is_gold": "true",
  "filter_paywall_enabled": "false",
  "camera_filter_paywall_enabled": "false",
  "filter_upsell_enabled": "false",
  "require_gold_for_filters": "false",
  "require_gold_for_filter": "false",
  "requires_gold_for_filters": "false",
  "requires_gold_for_filter": "false",
  "requires_gold_for_camera_filters": "false",
  "camera_filter_requires_gold": "false",
  "camera_filters_require_gold": "false",
  "ai_filter_requires_gold": "false",
  "ai_filters_require_gold": "false",
  "filter_requires_gold": "false",
  "filters_require_gold": "false",
  "filtered_image_requires_gold": "false",
  "filtered_images_require_gold": "false",
  "filter_gold_only": "false",
  "filters_gold_only": "false",
  "ai_filter_gold_only": "false",
  "ai_filters_gold_only": "false",
  "camera_filter_gold_only": "false",
  "camera_filters_gold_only": "false",
  "holiday_filters_gold_only": "false",
  "filtered_image_gold_only": "false",
  "filtered_images_gold_only": "false",
  "ai_moments_enabled": "true",
  "ai_moments_viewing_enabled": "true",
  "ai_moments_free_viewing": "true",
  "ai_viewing_requires_gold": "false",
  "lock_ai_moments_behind_gold": "false",
  "show_ai_gold_upsell": "false",
  "show_gold_upsell_on_view": "false",
  "unblur_ai_moments": "true",
  "unblur_gold_moments": "true",
  "ai_paywall_enabled": "false",
  "unlock_all_ai_styles": "true",
  "ai_camera_mode": "true",
  "camera_styles_enabled": "true",
  "cameraStylesEnabled": true,
  "camera_styles_premium": "false",
  "camera_style_gold_badge": "false",
  "camera_roll_video_trimming_enabled": "true",
  "ai_generation_daily_limit": "99999",
  "ai_free_generations_per_day": "99999",
  "locket_ai_generation_enabled": "true",
  "gold_moments_enabled": "true",
  "gold_moments_free_viewing": "true",
  "exclusive_moments_free": "true",
  "camera_filter_config": JSON.stringify({
    "allows_custom_filters": true,
    "show_filter_button": true,
    "sheet_enabled": true,
    "open_sheet_immediately": false,
    "can_use_all_filters": true,
    "all_filters_free": true,
    "is_subscriber": true,
    "unlocked": true,
    "allow_saving_all": true,
    "free_filters": ["all"],
    "holiday_filters_enabled": true,
    "holiday_filters_free": true,
    "sheet_filters": [
      {
        "title": { "en": "AI Hot Trend 🔥 (TikTok)", "vn": "AI Hot Trend 🔥 (TikTok)" },
        "filter_ids": ["ai_anime", "ai_ghibli", "ai_vintage", "ai_cyberpunk", "ai_cartoon", "ai_tiktok_trend", "ai_glamour", "ai_sketch", "ai_y2k", "ai_polaroid", "ai_claymation", "vintage_film", "anime_art", "cyber_dn"]
      },
      {
        "title": { "en": "dn VIP ✨", "vn": "dn VIP ✨" },
        "filter_ids": ["vintage_film", "anime_art", "cyber_dn", "flower_crown", "princess", "disco_lights", "cutesy", "looks_maxxing"]
      },
      {
        "title": { "en": "Cute ✨" },
        "filter_ids": ["cutesy", "sticker_face", "flower_crown", "love_bug"]
      },
      {
        "title": { "en": "Celebrate 🎉" },
        "filter_ids": ["slimed", "princess", "disco_lights", "cash_money", "happy_birthday"]
      },
      {
        "title": { "en": "Costumes 🎭" },
        "filter_ids": ["wedding", "cowboy_cowgirl", "giraffe", "clown"]
      },
      {
        "title": { "en": "Looks 💇" },
        "filter_ids": ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces"]
      },
      {
        "title": { "en": "Goofy 😂" },
        "filter_ids": ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"]
      }
    ],
    "picker_filters": [
      "ai_anime", "ai_ghibli", "ai_vintage", "ai_cyberpunk", "ai_cartoon", "ai_tiktok_trend", "ai_glamour", "ai_sketch", "ai_y2k", "ai_polaroid", "ai_claymation",
      "vintage_film", "anime_art", "cyber_dn",
      "flower_crown", "princess", "disco_lights", "cutesy", "looks_maxxing",
      "sticker_face", "love_bug", "slimed", "cash_money", "happy_birthday",
      "wedding", "cowboy_cowgirl", "giraffe", "clown",
      "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces",
      "okay_wig", "influencer", "toothless", "bye_brows"
    ]
  }),
  "camera_roll_preview_enabled": "true",
  "camera_roll_video_enabled": "true",
  "camera_roll_video_upload_enabled": "true",
  "internal_camera_roll_video_upload_enabled": "true",
  "longer_camera_roll_videos_enabled": "true",
  "longer_videos": "true",
  "camera_roll_video_max_duration": "60.0",
  "camera_roll_max_duration": "60.0",
  "camera_roll_duration": "60.0",
  "max_video_duration": "60.0",
  "video_max_duration": "60.0",
  "video_trim_max_duration": "60.0",
  "trim_max_duration": "60.0",
  "gold_max_duration": "60.0",
  "goldMaxDuration": "60.0",
  "max_file_size": "104857600",
  "max_upload_bytes": "104857600",
  "max_size_bytes": "104857600",
  "max_video_file_size": "104857600",
  "camera_video_recording": "{\"default\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"},\"gold\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"}}",
  "android_camera_video_recording": "{\"default\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"},\"gold\":{\"maximum_duration\":60000,\"size\":1080,\"file_type\":\"mp4\",\"video_codec\":\"h265\"}}",
  "photo_quality_balance": "quality",
  "android_photo_quality_balance": "quality",
  "video_quality_mbps": "2.5",
  "video_sound_enabled": "true",
  "microphone_enabled": "true",
  "camera_microphone_enabled": "true",
  "audio_session_deactivation_enabled": "true",
  "zoom_enabled": "true",
  "upload_main": "true",
  "upload_main_image_quality": "1.0",
  "upload_main_image_size": "2560",
  "upload_thumbnail_image_quality": "1.0",
  "upload_thumbnail_image_size": "2048",
  "upload_use_webp_thumbnail": "true",
  "android_upload_use_webp_thumbnail": "true",
  "max_friends_count": "999999",
  "friend_limit_mode": "0",
  "soft_friend_limit_threshold_count": "999999",
  "show_friend_limit_on_cam": "false",
  "signup_max_friends_count": "999999",
  "celebrity_inbox_limit": "999999",
  "friend_limit_geo_override": "{\"experiments\":{},\"area_code_overrides\":{}}",
  "friends_sheet_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"🌟🫶🌟\"},{\"threshold\":2000,\"emoji\":\"✨💟✨\"},{\"threshold\":5000,\"emoji\":\"⚡️😵‍💫⚡\"},{\"threshold\":10000,\"emoji\":\"✨⚡️😱⚡✨\"}]}",
  "friend_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"✨💗✨\"},{\"threshold\":2000,\"emoji\":\"✨️⭐️✨\"},{\"threshold\":5000,\"emoji\":\"✨💎✨\"},{\"threshold\":10000,\"emoji\":\"✨🔐💛✨\"}]}",
  "new_friends_monitoring_enabled": "true",
  "improved_friend_suggestions": "true",
  "show_friend_suggestions_by_default": "true",
  "emoji_friend_suggestions": "true",
  "prompt_contact_permissions_on_search": "true",
  "populate_phone_numbers_from_suggest_friends": "true",
  "hide_friends_enabled": "true",
  "hide_invite_links": "false",
  "hide_skip_contacts": "true",
  "show_all_contacts": "true",
  "show_invite_suggestions": "true",
  "show_no_friends_bottom_sheet": "false",
  "signup_allow_skip_add_friends": "true",
  "streak_config": "{\"minimum_recovery_count\":0,\"minimum_display_count\":0}",
  "moment_views_enabled": "true",
  "moment_views_v2": "true",
  "record_moment_views": "true",
  "notify_moment_views": "true",
  "get_moment_views_as_cloud_function": "true",
  "moment_reactions_v2": "true",
  "chat_reactions_enabled": "true",
  "conversation_reactions": "true",
  "typing_indicators_enabled": "true",
  "reply_prototype_enabled": "true",
  "messages_integration": "true",
  "conversations_enabled": "true",
  "fetch_moments_in_conversation": "true",
  "hide_chat_button": "false",
  "groups_enabled": "true",
  "send_to_self_only_mode": "always_enabled",
  "time_travel_rewind_v2_enabled": "true",
  "calendar_delete_moment_enabled": "true",
  "calendar_rewind_enabled": "false",
  "locket_yearbook_story_sharing_encouraged": "true",
  "rollcall_enabled": "true",
  "rollcall_comment_actions": "true",
  "rollcall_profile_button": "true",
  "rollcall_prompt_export_after_share": "true",
  "rollcall_confirm_skip_tagging": "false",
  "rollcall_tap_to_tag_enabled": "false",
  "widget_frame_event_max_images": "5",
  "android_widget_frame_event_enabled": "true",
  "widget_badge_enabled": "true",
  "widget_badge_v2": "true",
  "widget_stale_state_enabled": "false",
  "widget_last_sent_indicator": "false",
  "widget_sync_token_reload_mode": "clearTokenNever",
  "widget_frame_event": JSON.stringify(widgetFrameConfig),
  "live_activity_onboarding": "true",
  "live_activity_onboarding_variant": "friending",
  "register_live_activity_push_to_start_token": "true",
  "live_activity_remove_stale_start_token": "true",
  "notification_preferences_live_activities": "true",
  "notification_preferences": "true",
  "notification_reply_body_visible": "true",
  "prompt_notification_permissions_after_friending": "true",
  "activity_bar_enabled": "true",
  "journal_activity_bar_enabled": "true",
  "journal_settings": "{\"debug_menu_enabled\":false,\"focus_animation\":true,\"compact_header\":true,\"friends_button\":true,\"reverse_scroll_direction\":false,\"streak_visualization\":true,\"streak_visualization_style\":\"gradient\",\"streak_header_minimum_count\":0,\"streak_visualization_minimum_count\":2,\"overlay_indicators\":{\"location\":true,\"music\":true,\"static_content\":true,\"weather\":true}}",
  "qr_code_config": "{\"profile_enabled\":true,\"scanning_enabled\":true}",
  "custom_profile_pics": "true",
  "profile_menu_v2_enabled": "true",
  "cdn_domain_replacements": "{\"firebasestorage.googleapis.com\":\"cdn.locketcamera.com\"}",
  "cdn_domain_replacements_video": "true",
  "storage_bucket": "gs://locket-img",
  "storage_bucket_video": "gs://locket-video",
  "image_cache_max_age_sec": "157680000",
  "image_cache_max_size": "400000000",
  "history_cache_age_days": "1000",
  "user_cache_max_age_sec": "691200",
  "friends_cache_max_age_sec": "2592000",
  "image_fetch_cache": "true",
  "image_cache_use_shared": "true",
  "use_doc_dir_for_image_cache": "true",
  "efficient_history_cache_invalidation": "true",
  "timestamp_based_history_fetches": "true",
  "get_latest_moment_v2": "true",
  "fetch_users_from_cloud_function": "true",
  "refresh_interval": "60",
  "firestore_refresh_v2": "true",
  "firestore_refresh_v3": "true",
  "keychain_access_retries": "true",
  "blocked_users_cached_sync_enabled": "true",
  "join_testflight_enabled": "true",
  "safety_center": "true",
  "help_center": "true",
  "support_v2": "true",
  "privacy_choices_setting": "true",
  "request_att_permission": "true",
  "invite_link_preview_variant": "4",
  "share_history_config": "{\"prompt_enabled\":false,\"fetching_enabled\":true}",
  "share_history_prompt_enabled": "false",
  "use_thumbnails_for_sharing": "true",
  "use_thumbnails_in_timeline": "true",
  "persist_onboarding_step": "true",
  "onboarding_contact_permission_step": "true",
  "overlay_navigator_enabled": "true",
  "overlays_v2_config": "{\"suggestions_enabled\":true}",
  "captions_enabled": "true"
};

// Gắn các phần cấu hình tùy biến vào Remote Config (popup chỉ hiện 1 lần đầu khi đã kích hoạt)
remoteEntries['overlay_dynamic_captions'] = JSON.stringify(overlayDynamicCaptions);
overlayItems.push({"section":"🎨 Chứng nhận của Locket","items":[{"overlay_id":"caption:locket_cuti","source":"remote","caption":{"background":{"colors":["#35B5E8","#19A1D8"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Locket xác nhận bạn cutii","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:locket_xinh","source":"remote","caption":{"background":{"colors":["#FFD45C","#F5B91E"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Locket xác nhận bạn xjnh gái","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:locket_dep","source":"remote","caption":{"background":{"colors":["#258DEB","#1672D4"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Locket xác nhận bạn đẹp chai","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:locket_dangiu","source":"remote","caption":{"background":{"colors":["#FF638B","#F44772"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Locket xác nhận bạn dangiu","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:gai_dep","source":"remote","caption":{"background":{"colors":["#FF91AE","#F8759B"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Đã xác minh bạn là gái đẹp","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:trai_dep","source":"remote","caption":{"background":{"colors":["#4A9FEF","#267DD7"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Đã xác minh bạn là trai đẹp","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:be_ngoan","source":"remote","caption":{"background":{"colors":["#E9B9C5","#D9A4B3"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Đã xác nhận bạn là bé ngoan","text_color":"#FFFFFF","type":"static_content"}},{"overlay_id":"caption:tuyen_duong","source":"remote","caption":{"background":{"colors":["#D94A77","#B82D59"]},"icon":{"data":"checkmark.seal.fill","type":"sf_symbol"},"max_lines":1,"text":"Locket tuyên dương bạn cute","text_color":"#FFFFFF","type":"static_content"}}]});
remoteEntries['overlay_items'] = JSON.stringify(overlayItems);

// Gán toàn bộ vào phản hồi trả về cho ứng dụng Locket

// === THANH FILTER (replicate minhthoaine): objects NGAY trong camera_filter_config ===
var __fobjs = [{"uid":"hom_nay_an_gi","id":"hom_nay_an_gi","name":"Hôm Nay Ăn Gì?","category":"Khung Viền 🖼️","prompt":"hom_nay_an_gi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/hom_nay_an_gi.png","sfSymbol":"fork.knife","symbol":"fork.knife","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_4cut","id":"pb_cortis_4cut","name":"Photobooth Cortis","category":"Photobooth 📸","prompt":"pb_cortis_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_shinchan_4cut","id":"pb_shinchan_4cut","name":"Photobooth Shin-chan 4-Cut","category":"Photobooth 📸","prompt":"pb_shinchan_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_shinchan_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_supperman_4cut","id":"pb_supperman_4cut","name":"Photobooth Superman 4-Cut","category":"Photobooth 📸","prompt":"pb_supperman_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_supperman_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_meo_dang_yeu_4cut","id":"pb_meo_dang_yeu_4cut","name":"Photobooth Mèo Đáng Yêu","category":"Photobooth 📸","prompt":"pb_meo_dang_yeu_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_meo_dang_yeu_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"frame_ba_khi","id":"frame_ba_khi","name":"Khung Bá Khí","category":"Khung Viền 🖼️","prompt":"frame_ba_khi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/frame_ba_khi.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v1","id":"pb_cortis_v1","name":"Photobooth Cortis V1","category":"Photobooth 📸","prompt":"pb_cortis_v1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v1.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v2","id":"pb_cortis_v2","name":"Photobooth Cortis V2","category":"Photobooth 📸","prompt":"pb_cortis_v2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_cortis_v2.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_denim_ripped_2x2","id":"pb_denim_ripped_2x2","name":"Photobooth Denim Ripped 2x2","category":"Photobooth 📸","prompt":"pb_denim_ripped_2x2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_denim_ripped_2x2.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ech_xanh","id":"pb_ech_xanh","name":"Photobooth Ếch Xanh","category":"Photobooth 📸","prompt":"pb_ech_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ech_xanh.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_galaxy","id":"pb_galaxy","name":"Photobooth Galaxy Y2K","category":"Photobooth 📸","prompt":"pb_galaxy","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_galaxy.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_holo_4cut","id":"pb_holo_4cut","name":"Photobooth Hologram 4-Cut","category":"Photobooth 📸","prompt":"pb_holo_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_holo_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_photobooth_hello_kitty","id":"pb_photobooth_hello_kitty","name":"Photobooth Hello Kitty Cute","category":"Photobooth 📸","prompt":"pb_photobooth_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_photobooth_hello_kitty.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ripped_paper_4cut","id":"pb_ripped_paper_4cut","name":"Photobooth Giấy Xé Ripped","category":"Photobooth 📸","prompt":"pb_ripped_paper_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_ripped_paper_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_scrapbook_ripped_4cut","id":"pb_scrapbook_ripped_4cut","name":"Photobooth Scrapbook Vintage","category":"Photobooth 📸","prompt":"pb_scrapbook_ripped_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_scrapbook_ripped_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_denim_ripped","id":"pb_single_denim_ripped","name":"Photobooth Denim 1 Ô","category":"Khung Viền 🖼️","prompt":"pb_single_denim_ripped","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_denim_ripped.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_film_nostalgia","id":"pb_single_film_nostalgia","name":"Photobooth Film Nostalgia","category":"Khung Viền 🖼️","prompt":"pb_single_film_nostalgia","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_film_nostalgia.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_y2k_silver_holo","id":"pb_single_y2k_silver_holo","name":"Photobooth Y2K Silver Holo","category":"Khung Viền 🖼️","prompt":"pb_single_y2k_silver_holo","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_single_y2k_silver_holo.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_strawberry","id":"pb_strawberry","name":"Photobooth Dâu Tây Strawberry","category":"Photobooth 📸","prompt":"pb_strawberry","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_strawberry.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_trung_bac_thao","id":"pb_trung_bac_thao","name":"Photobooth Trứng Bắc Thảo","category":"Photobooth 📸","prompt":"pb_trung_bac_thao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_trung_bac_thao.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vien_hello_kitty","id":"pb_vien_hello_kitty","name":"Photobooth Viền Hello Kitty","category":"Photobooth 📸","prompt":"pb_vien_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vien_hello_kitty.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vintage","id":"pb_vintage","name":"Photobooth Vintage Classic","category":"Photobooth 📸","prompt":"pb_vintage","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_vintage.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_4cut","id":"photobooth_4cut","name":"Photobooth 4-Cut Classic","category":"Photobooth 📸","prompt":"photobooth_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_4cut.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_cute","id":"photobooth_cute","name":"Photobooth Pastel Cute","category":"Photobooth 📸","prompt":"photobooth_cute","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/photobooth_cute.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_anh_o_kitty_v_sao","id":"khung_anh_o_kitty_v_sao","name":"Khung Ô Kitty & Ngôi Sao","category":"Khung Viền 🖼️","prompt":"khung_anh_o_kitty_v_sao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_anh_o_kitty_v_sao.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_doraemon_shinchan_kitty","id":"khung_doraemon_shinchan_kitty","name":"Khung Doraemon & Shinchan","category":"Khung Viền 🖼️","prompt":"khung_doraemon_shinchan_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_doraemon_shinchan_kitty.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_h_ng_pastel","id":"khung_hello_kitty_h_ng_pastel","name":"Khung Hello Kitty Hồng Pastel","category":"Khung Viền 🖼️","prompt":"khung_hello_kitty_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_h_ng_pastel.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_pastel_ng_t_ng_o","id":"khung_hello_kitty_pastel_ng_t_ng_o","name":"Khung Hello Kitty Ngọt Ngào","category":"Khung Viền 🖼️","prompt":"khung_hello_kitty_pastel_ng_t_ng_o","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_hello_kitty_pastel_ng_t_ng_o.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_kh_ng_gian_xanh_pastel","id":"khung_kh_ng_gian_xanh_pastel","name":"Khung Không Gian Xanh Pastel","category":"Khung Viền 🖼️","prompt":"khung_kh_ng_gian_xanh_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_kh_ng_gian_xanh_pastel.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","id":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","name":"Khung Nhành Hoa Pastel Viền Xanh","category":"Khung Viền 🖼️","prompt":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_n_pastel_vi_n_ren","id":"khung_nh_n_pastel_vi_n_ren","name":"Khung Nhẫn Pastel Viền Ren","category":"Khung Viền 🖼️","prompt":"khung_nh_n_pastel_vi_n_ren","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_n_pastel_vi_n_ren.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_pastel_vi_n_s_h_i_c_u","id":"khung_nh_pastel_vi_n_s_h_i_c_u","name":"Khung Pastel Sò Hải Cẩu","category":"Khung Viền 🖼️","prompt":"khung_nh_pastel_vi_n_s_h_i_c_u","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_pastel_vi_n_s_h_i_c_u.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_shin_chan_vi_n_m_nh","id":"khung_nh_shin_chan_vi_n_m_nh","name":"Khung Shinchan Viền Mảnh","category":"Khung Viền 🖼️","prompt":"khung_nh_shin_chan_vi_n_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_shin_chan_vi_n_m_nh.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_vu_ng_m_ng_nh_n_b_c","id":"khung_nh_vu_ng_m_ng_nh_n_b_c","name":"Khung Vương Miện Bạc","category":"Khung Viền 🖼️","prompt":"khung_nh_vu_ng_m_ng_nh_n_b_c","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_nh_vu_ng_m_ng_nh_n_b_c.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_vu_ng_ng_i_sao_h_ng_pastel","id":"khung_vu_ng_ng_i_sao_h_ng_pastel","name":"Khung Vương Miện Sao Hồng","category":"Khung Viền 🖼️","prompt":"khung_vu_ng_ng_i_sao_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_vu_ng_ng_i_sao_h_ng_pastel.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_xanh_v_tay_sao_v_ng","id":"khung_xanh_v_tay_sao_v_ng","name":"Khung Xanh Vẽ Tay Sao Vàng","category":"Khung Viền 🖼️","prompt":"khung_xanh_v_tay_sao_v_ng","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/khung_xanh_v_tay_sao_v_ng.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"📸"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cao_tho_rung_hoa_xanh","id":"kl_cao_tho_rung_hoa_xanh","name":"Cáo & Thỏ Rừng Hoa Xanh","category":"Khung Viền 🖼️","prompt":"kl_cao_tho_rung_hoa_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cao_tho_rung_hoa_xanh.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_kuromi_pochacco_trang_den","id":"kl_kuromi_pochacco_trang_den","name":"Kuromi & Pochacco Trắng Đen","category":"Khung Viền 🖼️","prompt":"kl_kuromi_pochacco_trang_den","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_pochacco_trang_den.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_my_melody_no_hong_ngot_ngao","id":"kl_my_melody_no_hong_ngot_ngao","name":"My Melody Nơ Hồng Ngọt Ngào","category":"Khung Viền 🖼️","prompt":"kl_my_melody_no_hong_ngot_ngao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_my_melody_no_hong_ngot_ngao.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_no_ruy_bang_hong_toi_gian","id":"kl_no_ruy_bang_hong_toi_gian","name":"Nơ Ruy Băng Hồng Tối Giản","category":"Khung Viền 🖼️","prompt":"kl_no_ruy_bang_hong_toi_gian","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_no_ruy_bang_hong_toi_gian.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_we_bare_bears_ba_anh_em_gau","id":"kl_we_bare_bears_ba_anh_em_gau","name":"We Bare Bears Ba Anh Em Gấu","category":"Khung Viền 🖼️","prompt":"kl_we_bare_bears_ba_anh_em_gau","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_we_bare_bears_ba_anh_em_gau.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gau_con_meo_no_tim_trang","id":"kl_gau_con_meo_no_tim_trang","name":"Gấu Con & Mèo Nơ Tím Trắng","category":"Khung Viền 🖼️","prompt":"kl_gau_con_meo_no_tim_trang","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_con_meo_no_tim_trang.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tho_trang_no_hong_pastel","id":"kl_tho_trang_no_hong_pastel","name":"Thỏ Trắng Nơ Hồng Pastel","category":"Khung Viền 🖼️","prompt":"kl_tho_trang_no_hong_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_trang_no_hong_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_meo_den_kuromi_no_trang","id":"kl_meo_den_kuromi_no_trang","name":"Mèo Đen Kuromi Nơ Trắng","category":"Khung Viền 🖼️","prompt":"kl_meo_den_kuromi_no_trang","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_kuromi_no_trang.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hoa_hong_trai_tim_vien_hong","id":"kl_hoa_hong_trai_tim_vien_hong","name":"Hoa Hồng & Trái Tim Viền Hồng","category":"Khung Viền 🖼️","prompt":"kl_hoa_hong_trai_tim_vien_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_hong_trai_tim_vien_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_dau_tay_no_hong","id":"kl_hello_kitty_dau_tay_no_hong","name":"Hello Kitty Dâu Tây Nơ Hồng","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_dau_tay_no_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_dau_tay_no_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_kuromi_cinnamoroll_no_hong","id":"kl_kuromi_cinnamoroll_no_hong","name":"Kuromi & Cinnamoroll Nơ Hồng","category":"Khung Viền 🖼️","prompt":"kl_kuromi_cinnamoroll_no_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_kuromi_cinnamoroll_no_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tho_con_gau_nau_tra_sua","id":"kl_tho_con_gau_nau_tra_sua","name":"Thỏ Con, Gấu Nâu & Trà Sữa","category":"Khung Viền 🖼️","prompt":"kl_tho_con_gau_nau_tra_sua","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_con_gau_nau_tra_sua.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_khung_long_xanh","id":"kl_shin_chan_khung_long_xanh","name":"Shin-chan & Khủng Long Xanh","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_khung_long_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_khung_long_xanh.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tho_hong_dam_may_dang_yeu","id":"kl_tho_hong_dam_may_dang_yeu","name":"Thỏ Hồng Đám Mây Đáng Yêu","category":"Khung Viền 🖼️","prompt":"kl_tho_hong_dam_may_dang_yeu","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_dam_may_dang_yeu.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_doraemon_nobita_tuoi_tho","id":"kl_doraemon_nobita_tuoi_tho","name":"Doraemon & Nobita Tuổi Thơ","category":"Khung Viền 🖼️","prompt":"kl_doraemon_nobita_tuoi_tho","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_nobita_tuoi_tho.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_chiikawa_ban_be_de_thuong","id":"kl_chiikawa_ban_be_de_thuong","name":"Chiikawa & Bạn Bè Dễ Thương","category":"Khung Viền 🖼️","prompt":"kl_chiikawa_ban_be_de_thuong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chiikawa_ban_be_de_thuong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_hoa_anh_dao_hong","id":"kl_hello_kitty_hoa_anh_dao_hong","name":"Hello Kitty Hoa Anh Đào Hồng","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_hoa_anh_dao_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_hoa_anh_dao_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_no_tim_hong","id":"kl_shin_chan_no_tim_hong","name":"Shin-chan Nơ Tim Hồng","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_no_tim_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_no_tim_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_sanrio_kuromi_melody_tim","id":"kl_sanrio_kuromi_melody_tim","name":"Sanrio Kuromi & Melody Tím","category":"Khung Viền 🖼️","prompt":"kl_sanrio_kuromi_melody_tim","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_sanrio_kuromi_melody_tim.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cinnamoroll_xanh_trang_pastel","id":"kl_cinnamoroll_xanh_trang_pastel","name":"Cinnamoroll Xanh Trắng Pastel","category":"Khung Viền 🖼️","prompt":"kl_cinnamoroll_xanh_trang_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_trang_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_cam_trai_de_thuong","id":"kl_shin_chan_cam_trai_de_thuong","name":"Shin-chan Cắm Trại Dễ Thương","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_cam_trai_de_thuong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cam_trai_de_thuong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_banh_ngot_no_hong","id":"kl_hello_kitty_banh_ngot_no_hong","name":"Hello Kitty Bánh Ngọt Nơ Hồng","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_banh_ngot_no_hong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_banh_ngot_no_hong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_trai_tim_hong_dam_may_pastel","id":"kl_trai_tim_hong_dam_may_pastel","name":"Trái Tim Hồng Đám Mây Pastel","category":"Khung Viền 🖼️","prompt":"kl_trai_tim_hong_dam_may_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_trai_tim_hong_dam_may_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_meo_hong_ruy_bang_tim","id":"kl_meo_hong_ruy_bang_tim","name":"Mèo Hồng & Ruy Băng Tím","category":"Khung Viền 🖼️","prompt":"kl_meo_hong_ruy_bang_tim","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_hong_ruy_bang_tim.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_spongebob_bikini_bottom","id":"kl_spongebob_bikini_bottom","name":"SpongeBob & Bikini Bottom","category":"Khung Viền 🖼️","prompt":"kl_spongebob_bikini_bottom","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_spongebob_bikini_bottom.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cun_corgi_gau_truc_panda","id":"kl_cun_corgi_gau_truc_panda","name":"Cún Corgi & Gấu Trúc Panda","category":"Khung Viền 🖼️","prompt":"kl_cun_corgi_gau_truc_panda","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_corgi_gau_truc_panda.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_vien_cau_vong_neon_ruc_ro","id":"kl_vien_cau_vong_neon_ruc_ro","name":"Viền Cầu Vồng Neon Rực Rỡ","category":"Khung Viền 🖼️","prompt":"kl_vien_cau_vong_neon_ruc_ro","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cau_vong_neon_ruc_ro.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_chuoi_vang_kawaii_vui_nhon","id":"kl_chuoi_vang_kawaii_vui_nhon","name":"Chuối Vàng Kawaii Vui Nhộn","category":"Khung Viền 🖼️","prompt":"kl_chuoi_vang_kawaii_vui_nhon","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chuoi_vang_kawaii_vui_nhon.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_vien_hong_ruc_ro","id":"kl_hello_kitty_vien_hong_ruc_ro","name":"Hello Kitty Viền Hồng Rực Rỡ","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_vien_hong_ruc_ro","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_vien_hong_ruc_ro.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gau_nau_mua_thu_pastel","id":"kl_gau_nau_mua_thu_pastel","name":"Gấu Nâu Mùa Thu Pastel","category":"Khung Viền 🖼️","prompt":"kl_gau_nau_mua_thu_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_mua_thu_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cinnamoroll_xanh_duong_ngot","id":"kl_cinnamoroll_xanh_duong_ngot","name":"Cinnamoroll Xanh Dương Ngọt","category":"Khung Viền 🖼️","prompt":"kl_cinnamoroll_xanh_duong_ngot","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_xanh_duong_ngot.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_one_piece_luffy_dai_chien","id":"kl_one_piece_luffy_dai_chien","name":"One Piece Luffy Đại Chiến","category":"Khung Viền 🖼️","prompt":"kl_one_piece_luffy_dai_chien","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_dai_chien.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_doraemon_phep_thuat_xanh","id":"kl_doraemon_phep_thuat_xanh","name":"Doraemon Phép Thuật Xanh","category":"Khung Viền 🖼️","prompt":"kl_doraemon_phep_thuat_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_phep_thuat_xanh.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_co_dien_toi_gian","id":"kl_hello_kitty_co_dien_toi_gian","name":"Hello Kitty Cổ Điển Tối Giản","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_co_dien_toi_gian","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_co_dien_toi_gian.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_one_piece_luffy_gear_5_tim","id":"kl_one_piece_luffy_gear_5_tim","name":"One Piece Luffy Gear 5 Tím","category":"Khung Viền 🖼️","prompt":"kl_one_piece_luffy_gear_5_tim","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_one_piece_luffy_gear_5_tim.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_free_fire_booyah_ruc_lua","id":"kl_free_fire_booyah_ruc_lua","name":"Free Fire Booyah Rực Lửa","category":"Khung Viền 🖼️","prompt":"kl_free_fire_booyah_ruc_lua","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_free_fire_booyah_ruc_lua.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_hoi_ban_than","id":"kl_shin_chan_hoi_ban_than","name":"Shin-chan Hội Bạn Thân","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_hoi_ban_than","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_hoi_ban_than.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_luffy_gear_5_trang_tim","id":"kl_luffy_gear_5_trang_tim","name":"Luffy Gear 5 Trắng Tím","category":"Khung Viền 🖼️","prompt":"kl_luffy_gear_5_trang_tim","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_luffy_gear_5_trang_tim.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_bo_toc_do_mixi_vui_nhon","id":"kl_bo_toc_do_mixi_vui_nhon","name":"Bộ Tộc Độ Mixi Vui Nhộn","category":"Khung Viền 🖼️","prompt":"kl_bo_toc_do_mixi_vui_nhon","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_bo_toc_do_mixi_vui_nhon.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cun_con_banh_ngot_pastel","id":"kl_cun_con_banh_ngot_pastel","name":"Cún Con & Bánh Ngọt Pastel","category":"Khung Viền 🖼️","prompt":"kl_cun_con_banh_ngot_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cun_con_banh_ngot_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_be_meo_gau_nau_cau_vong","id":"kl_be_meo_gau_nau_cau_vong","name":"Bé Mèo, Gấu Nâu & Cầu Vồng","category":"Khung Viền 🖼️","prompt":"kl_be_meo_gau_nau_cau_vong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_be_meo_gau_nau_cau_vong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_dau_tay_gau_bong_pastel","id":"kl_dau_tay_gau_bong_pastel","name":"Dâu Tây & Gấu Bông Pastel","category":"Khung Viền 🖼️","prompt":"kl_dau_tay_gau_bong_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dau_tay_gau_bong_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hoa_anh_dao_sakura_cong_torii","id":"kl_hoa_anh_dao_sakura_cong_torii","name":"Hoa Anh Đào Sakura & Cổng Torii","category":"Khung Viền 🖼️","prompt":"kl_hoa_anh_dao_sakura_cong_torii","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hoa_anh_dao_sakura_cong_torii.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_doraemon_hay_yeu_ban_than","id":"kl_doraemon_hay_yeu_ban_than","name":"Doraemon Hãy Yêu Bản Thân","category":"Khung Viền 🖼️","prompt":"kl_doraemon_hay_yeu_ban_than","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_doraemon_hay_yeu_ban_than.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_bach_tuyet","id":"kl_shin_chan_bach_tuyet","name":"Shin-chan & Bạch Tuyết","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_bach_tuyet","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_bach_tuyet.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gau_nau_nho_pastel","id":"kl_gau_nau_nho_pastel","name":"Gấu Nâu Nhỏ Pastel","category":"Khung Viền 🖼️","prompt":"kl_gau_nau_nho_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_nau_nho_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_capybara_chill_cam_pastel","id":"kl_capybara_chill_cam_pastel","name":"Capybara Chill Cam Pastel","category":"Khung Viền 🖼️","prompt":"kl_capybara_chill_cam_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_capybara_chill_cam_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gau_bong_ca_phe_vintage","id":"kl_gau_bong_ca_phe_vintage","name":"Gấu Bông & Cà Phê Vintage","category":"Khung Viền 🖼️","prompt":"kl_gau_bong_ca_phe_vintage","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_bong_ca_phe_vintage.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_khung_instagram_toi_gian","id":"kl_khung_instagram_toi_gian","name":"Khung Instagram Tối Giản","category":"Khung Viền 🖼️","prompt":"kl_khung_instagram_toi_gian","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_khung_instagram_toi_gian.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_cinnamoroll_thien_than_xanh","id":"kl_cinnamoroll_thien_than_xanh","name":"Cinnamoroll Thiên Thần Xanh","category":"Khung Viền 🖼️","prompt":"kl_cinnamoroll_thien_than_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_cinnamoroll_thien_than_xanh.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gojo_satoru_jujutsu_kaisen","id":"kl_gojo_satoru_jujutsu_kaisen","name":"Gojo Satoru Jujutsu Kaisen","category":"Khung Viền 🖼️","prompt":"kl_gojo_satoru_jujutsu_kaisen","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gojo_satoru_jujutsu_kaisen.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_lionel_messi_goat_10","id":"kl_lionel_messi_goat_10","name":"Lionel Messi GOAT 10","category":"Khung Viền 🖼️","prompt":"kl_lionel_messi_goat_10","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_lionel_messi_goat_10.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_mua_dong_tuyet_roi_xanh","id":"kl_mua_dong_tuyet_roi_xanh","name":"Mùa Đông Tuyết Rơi Xanh","category":"Khung Viền 🖼️","prompt":"kl_mua_dong_tuyet_roi_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_mua_dong_tuyet_roi_xanh.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tham_tu_lung_danh_conan","id":"kl_tham_tu_lung_danh_conan","name":"Thám Tử Lừng Danh Conan","category":"Khung Viền 🖼️","prompt":"kl_tham_tu_lung_danh_conan","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tham_tu_lung_danh_conan.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_but_chi_vang","id":"kl_shin_chan_but_chi_vang","name":"Shin-chan Bút Chì Vàng","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_but_chi_vang","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_but_chi_vang.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_phi_hanh_gia_vu_tru_kawaii","id":"kl_phi_hanh_gia_vu_tru_kawaii","name":"Phi Hành Gia Vũ Trụ Kawaii","category":"Khung Viền 🖼️","prompt":"kl_phi_hanh_gia_vu_tru_kawaii","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_phi_hanh_gia_vu_tru_kawaii.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_meo_den_hoa_hong_do","id":"kl_meo_den_hoa_hong_do","name":"Mèo Đen & Hoa Hồng Đỏ","category":"Khung Viền 🖼️","prompt":"kl_meo_den_hoa_hong_do","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_den_hoa_hong_do.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tho_hong_no_tim_de_thuong","id":"kl_tho_hong_no_tim_de_thuong","name":"Thỏ Hồng & Nơ Tim Dễ Thương","category":"Khung Viền 🖼️","prompt":"kl_tho_hong_no_tim_de_thuong","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_no_tim_de_thuong.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_chu_meo_xanh_dam_may","id":"kl_chu_meo_xanh_dam_may","name":"Chú Mèo Xanh Đám Mây","category":"Khung Viền 🖼️","prompt":"kl_chu_meo_xanh_dam_may","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_chu_meo_xanh_dam_may.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_dragon_ball_songoku_super_saiyan","id":"kl_dragon_ball_songoku_super_saiyan","name":"Dragon Ball Songoku Super Saiyan","category":"Khung Viền 🖼️","prompt":"kl_dragon_ball_songoku_super_saiyan","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_dragon_ball_songoku_super_saiyan.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_conan_kid_1412_chibi","id":"kl_conan_kid_1412_chibi","name":"Conan & Kid 1412 Chibi","category":"Khung Viền 🖼️","prompt":"kl_conan_kid_1412_chibi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_conan_kid_1412_chibi.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_vien_chien_binh_do_vang_vip","id":"kl_vien_chien_binh_do_vang_vip","name":"Viền Chiến Binh Đỏ Vàng VIP","category":"Khung Viền 🖼️","prompt":"kl_vien_chien_binh_do_vang_vip","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_chien_binh_do_vang_vip.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_vien_cong_nghe_do_bac_gaming","id":"kl_vien_cong_nghe_do_bac_gaming","name":"Viền Công Nghệ Đỏ Bạc Gaming","category":"Khung Viền 🖼️","prompt":"kl_vien_cong_nghe_do_bac_gaming","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_vien_cong_nghe_do_bac_gaming.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_gau_truc_tre_xanh_kawaii","id":"kl_gau_truc_tre_xanh_kawaii","name":"Gấu Trúc & Tre Xanh Kawaii","category":"Khung Viền 🖼️","prompt":"kl_gau_truc_tre_xanh_kawaii","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_gau_truc_tre_xanh_kawaii.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_tho_hong_trai_tim_kawaii","id":"kl_tho_hong_trai_tim_kawaii","name":"Thỏ Hồng Trái Tim Kawaii","category":"Khung Viền 🖼️","prompt":"kl_tho_hong_trai_tim_kawaii","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_tho_hong_trai_tim_kawaii.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_heo_hong_pastel_dang_yeu","id":"kl_heo_hong_pastel_dang_yeu","name":"Heo Hồng Pastel Đáng Yêu","category":"Khung Viền 🖼️","prompt":"kl_heo_hong_pastel_dang_yeu","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_heo_hong_pastel_dang_yeu.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_shin_chan_cau_vong_sticker","id":"kl_shin_chan_cau_vong_sticker","name":"Shin-chan Cầu Vồng Sticker","category":"Khung Viền 🖼️","prompt":"kl_shin_chan_cau_vong_sticker","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_shin_chan_cau_vong_sticker.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_meo_cam_banh_quy_ngot","id":"kl_meo_cam_banh_quy_ngot","name":"Mèo Cam & Bánh Quy Ngọt","category":"Khung Viền 🖼️","prompt":"kl_meo_cam_banh_quy_ngot","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_meo_cam_banh_quy_ngot.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kl_hello_kitty_shin_chan_pastel","id":"kl_hello_kitty_shin_chan_pastel","name":"Hello Kitty × Shin-chan Pastel","category":"Khung Viền 🖼️","prompt":"kl_hello_kitty_shin_chan_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","tintColor":"#1D4ED8","colors":["#1D4ED8","#93C5FD"],"captureButtonColors":["#1D4ED8","#93C5FD"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/kl_hello_kitty_shin_chan_pastel.png","sfSymbol":"photo.artframe","symbol":"photo.artframe","emoji":"🖼️"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_1","id":"fh_2x2_basic_1","name":"Basic 1 (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_1.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_2","id":"fh_2x2_basic_2","name":"Basic 2 (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_2.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_3","id":"fh_2x2_basic_3","name":"Basic 3 (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_3","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_3.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_4","id":"fh_2x2_basic_4","name":"Basic 4 (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_4","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_4.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_5","id":"fh_2x2_basic_5","name":"Basic 5 (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_5","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_5.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_basic_photobooth","id":"fh_2x2_basic_photobooth","name":"Basic Photobooth (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_basic_photobooth","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_basic_photobooth.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_matcha","id":"fh_2x2_matcha","name":"Matcha (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_matcha","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_matcha.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_sweet_moments","id":"fh_2x2_sweet_moments","name":"Sweet Moments (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_sweet_moments","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_sweet_moments.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_cream_soda","id":"fh_2x2_cream_soda","name":"Cream Soda (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_cream_soda","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_cream_soda.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_retro_windows","id":"fh_2x2_retro_windows","name":"Retro Windows (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_retro_windows","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_retro_windows.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_magazine","id":"fh_2x2_magazine","name":"Magazine (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_magazine","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_magazine.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x2_camera_landscape","id":"fh_2x2_camera_landscape","name":"Camera Landscape (4 Ô)","category":"Photobooth 📸","prompt":"fh_2x2_camera_landscape","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x2_camera_landscape.png","sfSymbol":"square.grid.2x2","symbol":"square.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_1","id":"fh_2x3_basic_1","name":"Basic 1 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_1.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_2","id":"fh_2x3_basic_2","name":"Basic 2 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_2.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_3","id":"fh_2x3_basic_3","name":"Basic 3 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_3","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_3.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_4","id":"fh_2x3_basic_4","name":"Basic 4 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_4","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_4.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_5","id":"fh_2x3_basic_5","name":"Basic 5 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_5","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_5.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_basic_6","id":"fh_2x3_basic_6","name":"Basic 6 (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_basic_6","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_basic_6.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_loopy","id":"fh_2x3_loopy","name":"Loopy (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_loopy","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_loopy.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_shinosuke","id":"fh_2x3_shinosuke","name":"Shin-chan (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_shinosuke","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_shinosuke.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_hellokitty","id":"fh_2x3_hellokitty","name":"Hello Kitty (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_hellokitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_hellokitty.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"fh_2x3_y2k","id":"fh_2x3_y2k","name":"Y2K (6 Ô)","category":"Photobooth 6 Ô 📸","prompt":"fh_2x3_y2k","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/fh_2x3_y2k.png","sfSymbol":"rectangle.grid.2x2","symbol":"rectangle.grid.2x2","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_white","id":"pb_2cut_white","name":"2 Ảnh Dọc Trắng Basic","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_white","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_white.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_black","id":"pb_2cut_black","name":"2 Ảnh Dọc Đen Minimal","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_black","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_black.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_pastel_pink","id":"pb_2cut_pastel_pink","name":"2 Ảnh Dọc Hồng Pastel","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_pastel_pink","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_pastel_pink.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_baby_blue","id":"pb_2cut_baby_blue","name":"2 Ảnh Dọc Xanh Pastel","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_baby_blue","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_baby_blue.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_cream","id":"pb_2cut_cream","name":"2 Ảnh Dọc Kem Vintage","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_cream","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_cream.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_matcha","id":"pb_2cut_matcha","name":"2 Ảnh Dọc Matcha","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_matcha","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","tintColor":"#FF8A3D","colors":["#FF9A3C","#4FC3F7"],"captureButtonColors":["#FF9A3C","#4FC3F7"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_matcha.png","sfSymbol":"rectangle.split.2x1","symbol":"rectangle.split.2x1","emoji":"🍜"},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_white","id":"pb_2cut_h_white","name":"2 Ảnh Ngang Trắng Basic","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_white","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_white.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_black","id":"pb_2cut_h_black","name":"2 Ảnh Ngang Đen Minimal","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_black","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_black.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_pastel_pink","id":"pb_2cut_h_pastel_pink","name":"2 Ảnh Ngang Hồng Pastel","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_pastel_pink","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_pastel_pink.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_baby_blue","id":"pb_2cut_h_baby_blue","name":"2 Ảnh Ngang Xanh Pastel","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_baby_blue","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_baby_blue.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_cream","id":"pb_2cut_h_cream","name":"2 Ảnh Ngang Kem Vintage","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_cream","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_cream.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_2cut_h_matcha","id":"pb_2cut_h_matcha","name":"2 Ảnh Ngang Matcha","category":"Photobooth 2 Ô 📸","prompt":"pb_2cut_h_matcha","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","overlayImageUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","overlayImageURL":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","colors":["#FF758C","#FF7EB3"],"captureButtonColors":["#FF758C","#FF7EB3"],"icon":{"url":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","iconUrl":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","remoteImage":"https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/pb_2cut_h_matcha.png","sfSymbol":"rectangle.split.1x2","symbol":"rectangle.split.1x2","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true}];
var __fsheet = [{"id":"group_photobooth","title":{"en":"Photobooth 4 Ô 📸","vi":"Photobooth 4 Ô 📸"},"filterIds":["pb_cortis_4cut","pb_shinchan_4cut","pb_supperman_4cut","pb_meo_dang_yeu_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_ech_xanh","pb_galaxy","pb_holo_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","photobooth_4cut","photobooth_cute","fh_2x2_basic_1","fh_2x2_basic_2","fh_2x2_basic_3","fh_2x2_basic_4","fh_2x2_basic_5","fh_2x2_basic_photobooth","fh_2x2_matcha","fh_2x2_sweet_moments","fh_2x2_cream_soda","fh_2x2_retro_windows","fh_2x2_magazine","fh_2x2_camera_landscape"],"filter_ids":["pb_cortis_4cut","pb_shinchan_4cut","pb_supperman_4cut","pb_meo_dang_yeu_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_ech_xanh","pb_galaxy","pb_holo_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","photobooth_4cut","photobooth_cute"],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true},{"id":"group_photobooth_2cut","title":{"en":"Photobooth 2 Ô 📸","vi":"Photobooth 2 Ô 📸"},"filterIds":["pb_2cut_white","pb_2cut_black","pb_2cut_pastel_pink","pb_2cut_baby_blue","pb_2cut_cream","pb_2cut_matcha"]},{"id":"group_photobooth_6cut","title":{"en":"Photobooth 6 Ô 📸","vi":"Photobooth 6 Ô 📸"},"filterIds":["fh_2x3_basic_1","fh_2x3_basic_2","fh_2x3_basic_3","fh_2x3_basic_4","fh_2x3_basic_5","fh_2x3_basic_6","fh_2x3_loopy","fh_2x3_shinosuke","fh_2x3_hellokitty","fh_2x3_y2k"]},{"id":"group_frames","title":{"en":"Khung Viền Đơn 🖼️","vi":"Khung Viền Đơn 🖼️"},"filterIds":["hom_nay_an_gi","frame_ba_khi","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kl_cao_tho_rung_hoa_xanh","kl_kuromi_pochacco_trang_den","kl_my_melody_no_hong_ngot_ngao","kl_no_ruy_bang_hong_toi_gian","kl_we_bare_bears_ba_anh_em_gau","kl_gau_con_meo_no_tim_trang","kl_tho_trang_no_hong_pastel","kl_meo_den_kuromi_no_trang","kl_hoa_hong_trai_tim_vien_hong","kl_hello_kitty_dau_tay_no_hong","kl_kuromi_cinnamoroll_no_hong","kl_tho_con_gau_nau_tra_sua","kl_shin_chan_khung_long_xanh","kl_tho_hong_dam_may_dang_yeu","kl_doraemon_nobita_tuoi_tho","kl_chiikawa_ban_be_de_thuong","kl_hello_kitty_hoa_anh_dao_hong","kl_shin_chan_no_tim_hong","kl_sanrio_kuromi_melody_tim","kl_cinnamoroll_xanh_trang_pastel","kl_shin_chan_cam_trai_de_thuong","kl_hello_kitty_banh_ngot_no_hong","kl_trai_tim_hong_dam_may_pastel","kl_meo_hong_ruy_bang_tim","kl_spongebob_bikini_bottom","kl_cun_corgi_gau_truc_panda","kl_vien_cau_vong_neon_ruc_ro","kl_chuoi_vang_kawaii_vui_nhon","kl_hello_kitty_vien_hong_ruc_ro","kl_gau_nau_mua_thu_pastel","kl_cinnamoroll_xanh_duong_ngot","kl_one_piece_luffy_dai_chien","kl_doraemon_phep_thuat_xanh","kl_hello_kitty_co_dien_toi_gian","kl_one_piece_luffy_gear_5_tim","kl_free_fire_booyah_ruc_lua","kl_shin_chan_hoi_ban_than","kl_luffy_gear_5_trang_tim","kl_bo_toc_do_mixi_vui_nhon","kl_cun_con_banh_ngot_pastel","kl_be_meo_gau_nau_cau_vong","kl_dau_tay_gau_bong_pastel","kl_hoa_anh_dao_sakura_cong_torii","kl_doraemon_hay_yeu_ban_than","kl_shin_chan_bach_tuyet","kl_gau_nau_nho_pastel","kl_capybara_chill_cam_pastel","kl_gau_bong_ca_phe_vintage","kl_khung_instagram_toi_gian","kl_cinnamoroll_thien_than_xanh","kl_gojo_satoru_jujutsu_kaisen","kl_lionel_messi_goat_10","kl_mua_dong_tuyet_roi_xanh","kl_tham_tu_lung_danh_conan","kl_shin_chan_but_chi_vang","kl_phi_hanh_gia_vu_tru_kawaii","kl_meo_den_hoa_hong_do","kl_tho_hong_no_tim_de_thuong","kl_chu_meo_xanh_dam_may","kl_dragon_ball_songoku_super_saiyan","kl_conan_kid_1412_chibi","kl_vien_chien_binh_do_vang_vip","kl_vien_cong_nghe_do_bac_gaming","kl_gau_truc_tre_xanh_kawaii","kl_tho_hong_trai_tim_kawaii","kl_heo_hong_pastel_dang_yeu","kl_shin_chan_cau_vong_sticker","kl_meo_cam_banh_quy_ngot","kl_hello_kitty_shin_chan_pastel"],"filter_ids":["hom_nay_an_gi","frame_ba_khi","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kl_cao_tho_rung_hoa_xanh","kl_kuromi_pochacco_trang_den","kl_my_melody_no_hong_ngot_ngao","kl_no_ruy_bang_hong_toi_gian","kl_we_bare_bears_ba_anh_em_gau","kl_gau_con_meo_no_tim_trang","kl_tho_trang_no_hong_pastel","kl_meo_den_kuromi_no_trang","kl_hoa_hong_trai_tim_vien_hong","kl_hello_kitty_dau_tay_no_hong","kl_kuromi_cinnamoroll_no_hong","kl_tho_con_gau_nau_tra_sua","kl_shin_chan_khung_long_xanh","kl_tho_hong_dam_may_dang_yeu","kl_doraemon_nobita_tuoi_tho","kl_chiikawa_ban_be_de_thuong","kl_hello_kitty_hoa_anh_dao_hong","kl_shin_chan_no_tim_hong","kl_sanrio_kuromi_melody_tim","kl_cinnamoroll_xanh_trang_pastel","kl_shin_chan_cam_trai_de_thuong","kl_hello_kitty_banh_ngot_no_hong","kl_trai_tim_hong_dam_may_pastel","kl_meo_hong_ruy_bang_tim","kl_spongebob_bikini_bottom","kl_cun_corgi_gau_truc_panda","kl_vien_cau_vong_neon_ruc_ro","kl_chuoi_vang_kawaii_vui_nhon","kl_hello_kitty_vien_hong_ruc_ro","kl_gau_nau_mua_thu_pastel","kl_cinnamoroll_xanh_duong_ngot","kl_one_piece_luffy_dai_chien","kl_doraemon_phep_thuat_xanh","kl_hello_kitty_co_dien_toi_gian","kl_one_piece_luffy_gear_5_tim","kl_free_fire_booyah_ruc_lua","kl_shin_chan_hoi_ban_than","kl_luffy_gear_5_trang_tim","kl_bo_toc_do_mixi_vui_nhon","kl_cun_con_banh_ngot_pastel","kl_be_meo_gau_nau_cau_vong","kl_dau_tay_gau_bong_pastel","kl_hoa_anh_dao_sakura_cong_torii","kl_doraemon_hay_yeu_ban_than","kl_shin_chan_bach_tuyet","kl_gau_nau_nho_pastel","kl_capybara_chill_cam_pastel","kl_gau_bong_ca_phe_vintage","kl_khung_instagram_toi_gian","kl_cinnamoroll_thien_than_xanh","kl_gojo_satoru_jujutsu_kaisen","kl_lionel_messi_goat_10","kl_mua_dong_tuyet_roi_xanh","kl_tham_tu_lung_danh_conan","kl_shin_chan_but_chi_vang","kl_phi_hanh_gia_vu_tru_kawaii","kl_meo_den_hoa_hong_do","kl_tho_hong_no_tim_de_thuong","kl_chu_meo_xanh_dam_may","kl_dragon_ball_songoku_super_saiyan","kl_conan_kid_1412_chibi","kl_vien_chien_binh_do_vang_vip","kl_vien_cong_nghe_do_bac_gaming","kl_gau_truc_tre_xanh_kawaii","kl_tho_hong_trai_tim_kawaii","kl_heo_hong_pastel_dang_yeu","kl_shin_chan_cau_vong_sticker","kl_meo_cam_banh_quy_ngot","kl_hello_kitty_shin_chan_pastel"],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true}];
var __fpick = ["pb_cortis_4cut","pb_shinchan_4cut","pb_supperman_4cut","pb_meo_dang_yeu_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_ech_xanh","pb_galaxy","pb_holo_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","photobooth_4cut","photobooth_cute","hom_nay_an_gi","frame_ba_khi","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kl_cao_tho_rung_hoa_xanh","kl_kuromi_pochacco_trang_den","kl_my_melody_no_hong_ngot_ngao","kl_no_ruy_bang_hong_toi_gian","kl_we_bare_bears_ba_anh_em_gau","kl_gau_con_meo_no_tim_trang","kl_tho_trang_no_hong_pastel","kl_meo_den_kuromi_no_trang","kl_hoa_hong_trai_tim_vien_hong","kl_hello_kitty_dau_tay_no_hong","kl_kuromi_cinnamoroll_no_hong","kl_tho_con_gau_nau_tra_sua","kl_shin_chan_khung_long_xanh","kl_tho_hong_dam_may_dang_yeu","kl_doraemon_nobita_tuoi_tho","kl_chiikawa_ban_be_de_thuong","kl_hello_kitty_hoa_anh_dao_hong","kl_shin_chan_no_tim_hong","kl_sanrio_kuromi_melody_tim","kl_cinnamoroll_xanh_trang_pastel","kl_shin_chan_cam_trai_de_thuong","kl_hello_kitty_banh_ngot_no_hong","kl_trai_tim_hong_dam_may_pastel","kl_meo_hong_ruy_bang_tim","kl_spongebob_bikini_bottom","kl_cun_corgi_gau_truc_panda","kl_vien_cau_vong_neon_ruc_ro","kl_chuoi_vang_kawaii_vui_nhon","kl_hello_kitty_vien_hong_ruc_ro","kl_gau_nau_mua_thu_pastel","kl_cinnamoroll_xanh_duong_ngot","kl_one_piece_luffy_dai_chien","kl_doraemon_phep_thuat_xanh","kl_hello_kitty_co_dien_toi_gian","kl_one_piece_luffy_gear_5_tim","kl_free_fire_booyah_ruc_lua","kl_shin_chan_hoi_ban_than","kl_luffy_gear_5_trang_tim","kl_bo_toc_do_mixi_vui_nhon","kl_cun_con_banh_ngot_pastel","kl_be_meo_gau_nau_cau_vong","kl_dau_tay_gau_bong_pastel","kl_hoa_anh_dao_sakura_cong_torii","kl_doraemon_hay_yeu_ban_than","kl_shin_chan_bach_tuyet","kl_gau_nau_nho_pastel","kl_capybara_chill_cam_pastel","kl_gau_bong_ca_phe_vintage","kl_khung_instagram_toi_gian","kl_cinnamoroll_thien_than_xanh","kl_gojo_satoru_jujutsu_kaisen","kl_lionel_messi_goat_10","kl_mua_dong_tuyet_roi_xanh","kl_tham_tu_lung_danh_conan","kl_shin_chan_but_chi_vang","kl_phi_hanh_gia_vu_tru_kawaii","kl_meo_den_hoa_hong_do","kl_tho_hong_no_tim_de_thuong","kl_chu_meo_xanh_dam_may","kl_dragon_ball_songoku_super_saiyan","kl_conan_kid_1412_chibi","kl_vien_chien_binh_do_vang_vip","kl_vien_cong_nghe_do_bac_gaming","kl_gau_truc_tre_xanh_kawaii","kl_tho_hong_trai_tim_kawaii","kl_heo_hong_pastel_dang_yeu","kl_shin_chan_cau_vong_sticker","kl_meo_cam_banh_quy_ngot","kl_hello_kitty_shin_chan_pastel","fh_2x2_basic_1","fh_2x2_basic_2","fh_2x2_basic_3","fh_2x2_basic_4","fh_2x2_basic_5","fh_2x2_basic_photobooth","fh_2x2_matcha","fh_2x2_sweet_moments","fh_2x2_cream_soda","fh_2x2_retro_windows","fh_2x2_magazine","fh_2x2_camera_landscape","fh_2x3_basic_1","fh_2x3_basic_2","fh_2x3_basic_3","fh_2x3_basic_4","fh_2x3_basic_5","fh_2x3_basic_6","fh_2x3_loopy","fh_2x3_shinosuke","fh_2x3_hellokitty","fh_2x3_y2k","pb_2cut_white","pb_2cut_black","pb_2cut_pastel_pink","pb_2cut_baby_blue","pb_2cut_cream","pb_2cut_matcha"];
var __cfc = {
  showFilterButton: true, show_filter_button: true, allowsCustomFilters: true, allows_custom_filters: true,
  referenceImageAttachmentEnabled: true, reference_image_attachment_enabled: true,
  sheetEnabled: true, sheet_enabled: true, openSheetImmediately: false, open_sheet_immediately: false,
  pickerFilters: __fpick, picker_filters: __fpick,
  filterGroups: __fsheet, filter_groups: __fsheet, sheetFilters: __fsheet, sheet_filters: __fsheet,
  remoteFilters: __fobjs, remote_filters: __fobjs, filters: __fobjs
};
remoteEntries["camera_filter_config"] = JSON.stringify(__cfc);
remoteEntries["cameraFilterConfig"] = remoteEntries["camera_filter_config"];
// ★ NGUYÊN BỘ CỜ minhthoaine (gồm GEO US — filter có thể khóa theo vùng) + gold/paywall.
["camera_filters_enabled", "camera_filter_enabled", "camera_filter_sheet_enabled", "camera_filter_picker_enabled",
  "holiday_filters_enabled", "ai_filters_enabled", "ai_filters_free", "holiday_filters_free",
  "free_filters_enabled", "filter_selection_enabled", "camera_filter_sheet_selection_enabled", "sheet_filters_selectable",
  "dismiss_filter_sheet_on_select", "allows_custom_filters", "all_filters_free", "unlocked_filters", "is_us_user",
  "is_gold", "has_gold", "is_gold_user", "user_is_gold", "gold_user", "gold_active"
].forEach(function (k) { remoteEntries[k] = "true"; });
["camera_filter_gold_only", "camera_filters_gold_only", "holiday_filters_gold_only", "filter_gold_only", "filters_gold_only",
  "ai_filter_gold_only", "ai_filters_gold_only", "filter_paywall_enabled", "camera_filter_paywall_enabled", "filter_upsell_enabled",
  "require_gold_for_filters", "require_gold_for_filter", "requires_gold_for_filters", "requires_gold_for_filter",
  "requires_gold_for_camera_filters", "camera_filter_requires_gold", "camera_filters_require_gold", "ai_filter_requires_gold",
  "ai_filters_require_gold", "filter_requires_gold", "filters_require_gold", "filtered_image_requires_gold",
  "filtered_images_require_gold", "filtered_image_gold_only", "filtered_images_gold_only"
].forEach(function (k) { remoteEntries[k] = "false"; });
remoteEntries["country_code"] = "US"; remoteEntries["region_code"] = "US";
remoteEntries["camera_filter_max_count"] = "150"; remoteEntries["max_camera_filters"] = "150";
remoteEntries["celebrity_filter_config"] = JSON.stringify({ celebrityUid: "locket_admin_custom", cameraFilterConfig: __cfc });
remoteEntries["cache_ttl_seconds"] = "0";
remoteEntries["client_cache_ttl_sec"] = "0";

const notActivatedPopupConfig = {
  "tag": "LOCKET GOLD",
  "tag_gradient": true,
  "tag_style": "gold_gradient",
  "title": "Bạn chưa kích hoạt\nLocket Gold",
  "feature_set": [
    {
      "title": "Liên hệ Zalo: 0348385232\nđể kích hoạt ngay!",
      "body": "Tài khoản của bạn chưa được cấp quyền.\nNhắn Zalo 0348385232 để mở khoá Gold & Photobooth.",
      "imageURL": "https://cdn.upanhlaylink.com/i/e2C7eRiD.jpg"
    }
  ],
  "primary_button_title": "Đã hiểu",
  "campaign": "locket_gold_not_activated_v1",
  "start_at": "2020-01-01T00:00:00",
  "end_at": "3000-12-31T23:59:59",
  "use_local_time_zone": true
};

function applyRemoteAndFinish(allowed, frameDelta) {
  try {
    if (typeof $persistentStore !== "undefined" && $persistentStore.write) {
      $persistentStore.write(allowed ? "1" : "0", "lkg_gold_allowed");
    }
  } catch (_) {}

  if (allowed) {
    if (frameDelta && (Array.isArray(frameDelta.hiddenFrames) || Array.isArray(frameDelta.customFrames))) {
      try {
        if (typeof $persistentStore !== "undefined" && $persistentStore.write) {
          $persistentStore.write(JSON.stringify(frameDelta), "lkg_cached_frame_delta");
        }
      } catch (_) {}
      const hiddenSet = new Set(Array.isArray(frameDelta.hiddenFrames) ? frameDelta.hiddenFrames : []);
      const customList = Array.isArray(frameDelta.customFrames) ? frameDelta.customFrames : [];
      const customUids = customList.map((f) => f && f.uid).filter(Boolean);
      const customUidSet = new Set(customUids);

      const nextObjs = __fobjs.filter((f) => f && !hiddenSet.has(f.uid) && !customUidSet.has(f.uid)).concat(customList);
      const nextPick = __fpick.filter((id) => !hiddenSet.has(id) && !customUidSet.has(id)).concat(customUids);
      const nextSheet = __fsheet.map((g, idx) => {
        const ids = Array.isArray(g.filterIds) ? g.filterIds.filter((id) => !hiddenSet.has(id) && !customUidSet.has(id)) : [];
        return Object.assign({}, g, { filterIds: idx === 0 ? ids.concat(customUids) : ids });
      });

      __cfc.pickerFilters = nextPick;
      __cfc.picker_filters = nextPick;
      __cfc.filterGroups = nextSheet;
      __cfc.filter_groups = nextSheet;
      __cfc.sheetFilters = nextSheet;
      __cfc.sheet_filters = nextSheet;
      __cfc.remoteFilters = nextObjs;
      __cfc.remote_filters = nextObjs;
      __cfc.filters = nextObjs;
      remoteEntries["camera_filter_config"] = JSON.stringify(__cfc);
      remoteEntries["cameraFilterConfig"] = remoteEntries["camera_filter_config"];
      remoteEntries["celebrity_filter_config"] = JSON.stringify({ celebrityUid: "locket_admin_custom", cameraFilterConfig: __cfc });
      remoteEntries["camera_filter_max_count"] = String(Math.max(150, nextObjs.length));
      remoteEntries["max_camera_filters"] = String(Math.max(150, nextObjs.length));
    }
    let __popupShown = false;
    try {
      if (typeof $persistentStore !== "undefined" && $persistentStore.read && $persistentStore.write) {
        __popupShown = $persistentStore.read("lkg_gold_popup_shown") === "1";
        if (!__popupShown) {
          $persistentStore.write("1", "lkg_gold_popup_shown");
        }
      }
    } catch (_) {}
    if (!__popupShown) {
      remoteEntries['feature_discovery_popup_config'] = JSON.stringify(popupConfig);
    } else {
      delete remoteEntries['feature_discovery_popup_config'];
      if (obj && obj.entries) delete obj.entries['feature_discovery_popup_config'];
    }
    Object.assign(obj.entries, remoteEntries);
  } else {
    obj.entries['feature_discovery_popup_config'] = JSON.stringify(notActivatedPopupConfig);
  }

  obj.entries['cache_ttl_seconds'] = "0";
  obj.entries['client_cache_ttl_sec'] = "0";
  obj.entries['minimum_fetch_interval_seconds'] = "0";

  obj['state'] = "UPDATE";
  obj['templateVersion'] = String(Date.now());
  obj['Attention'] = "Chúc mừng bạn! Bản quyền thuộc về Two ( DN ).";

  $done({ body: JSON.stringify(obj) });
}

let __rcUid = "";
let __rcUser = "";
try {
  if (typeof $persistentStore !== "undefined" && $persistentStore.read) {
    __rcUid = $persistentStore.read("lkg_uid") || "";
    __rcUser = $persistentStore.read("lkg_username") || "";
  }
} catch (_) {}

if (typeof $httpClient !== "undefined" && $httpClient.get) {
  const __q = "https://locket-photobooth.nguyenhominhquan2906.workers.dev/api/check-access?uid=" + encodeURIComponent(__rcUid) + "&username=" + encodeURIComponent(__rcUser) + "&include_frames=1";
  $httpClient.get({ url: __q, timeout: 5 }, function (err, resp, data) {
    if (err || !data) {
      let cached = false;
      let cachedDelta = null;
      try {
        if (typeof $persistentStore !== "undefined" && $persistentStore.read) {
          cached = $persistentStore.read("lkg_gold_allowed") === "1";
          const cfRaw = $persistentStore.read("lkg_cached_frame_delta");
          if (cfRaw) cachedDelta = JSON.parse(cfRaw);
        }
      } catch (_) {}
      return applyRemoteAndFinish(cached, cachedDelta);
    }
    try {
      const parsed = JSON.parse(data);
      const delta = (Array.isArray(parsed.hiddenFrames) || Array.isArray(parsed.customFrames))
        ? { hiddenFrames: parsed.hiddenFrames || [], customFrames: parsed.customFrames || [] }
        : null;
      return applyRemoteAndFinish(!!parsed.allowed, delta);
    } catch (_) {
      return applyRemoteAndFinish(false, null);
    }
  });
} else {
  applyRemoteAndFinish(false, null);
}
