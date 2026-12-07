import { Keyboard } from "grammy";

const ADMIN_ID = 7472070142;

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🔐 LUTEX SECURITY\n\n" +
      "این یک نمایش امنیتی شبیه‌سازی‌شده است.\n" +
      "اگر شماره تماست را ارسال کنی، شماره برای مدیر ربات نیز فرستاده می‌شود.\n" +
      "با زدن دکمه زیر با این ارسال موافقت می‌کنی.",
      {
        reply_markup: new Keyboard()
          .requestContact("📱 موافقم؛ ارسال شماره تماس")
          .resized()
          .oneTime()
      }
    );
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(
      "دستورها:\n/start شروع\n/id نمایش شناسه"
    );
  });

  bot.command("id", async (ctx) => {
    await ctx.reply(`Your ID: ${ctx.from?.id ?? "unknown"}`);
  });

  bot.on("message:contact", async (ctx) => {
    const contact = ctx.message.contact;

    if (contact.user_id !== ctx.from.id) {
      await ctx.reply("لطفاً فقط شماره تماس خودت را ارسال کن.");
      return;
    }

    try {
      await ctx.api.sendMessage(
        ADMIN_ID,
        "📥 کاربر با رضایت شماره‌اش را ارسال کرد.\n" +
        `Name: ${ctx.from.first_name}\n` +
        `Username: @${ctx.from.username || "ندارد"}\n` +
        `User ID: ${ctx.from.id}\n` +
        `Phone: ${contact.phone_number}`
      );
    } catch (error) {
      console.error("Admin notification failed:", error);
      await ctx.reply("خطا در ارسال اعلان به مدیر.");
      return;
    }

    const msg = await ctx.reply(
      "🔵 LUTEX SECURITY\n\nدر حال آماده‌سازی نمایش..."
    );

    const steps = [
      "Preparing demo...",
      "Checking demo session...",
      "Running simulated security scan...",
      "Completing demonstration..."
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 900));
      await ctx.api.editMessageText(
        ctx.chat.id,
        msg.message_id,
        `🔵 LUTEX SECURITY\n\n⚙️ ${step}`
      );
    }

    for (let i = 0; i <= 100; i += 10) {
      const bar = "█".repeat(i / 10) + "░".repeat(10 - i / 10);

      await ctx.api.editMessageText(
        ctx.chat.id,
        msg.message_id,
        `🔴 DEMO SECURITY SCAN\n\n[${bar}] ${i}%\n\nSIMULATION ONLY — no device or account access`
      );

      await new Promise(resolve => setTimeout(resolve, 300));
    }

    await ctx.reply(
      "🔐 LUTEX SECURITY\n\n" +
      "DEMO COMPLETED\n" +
      "SIMULATION ONLY\n" +
      "هیچ حساب یا دستگاهی دسترسی داده نشده است."
    );
  });

  bot.on("message:text", async (ctx) => {
    if (ctx.message.text.startsWith("/")) return;

    await ctx.reply("🔐 LUTEX SECURITY\n\nبرای شروع /start را بزن.");
  });
}
