
import { Keyboard } from "grammy"

const ADMIN_ID = 7472070142

export function registerCommands(bot) {

  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🔐 LUTEX SECURITY\n\n" +
      "Welcome to Lutex Security System.\n\n" +
      "برای ادامه، در صورت تمایل شماره تماس خودت را ارسال کن.\n\n" +
      "⚠️ شماره‌ای که ارسال می‌کنی برای مدیر ربات نیز فرستاده می‌شود.",
      {
        reply_markup: new Keyboard()
          .requestContact("📱 ارسال شماره تماس من")
          .resized()
          .oneTime()
      }
    )
  })

  bot.command("help", (ctx) =>
    ctx.reply("LUTEX SECURITY\n\n/start - شروع\n/id - شناسه کاربری\n")
  )

  bot.command("id", (ctx) =>
    ctx.reply(`Your ID: ${ctx.from.id}`)
  )

  bot.on("message:contact", async (ctx) => {
    const contact = ctx.message.contact

    if (!contact.user_id || contact.user_id !== ctx.from.id) {
      return ctx.reply("⚠️ لطفاً فقط شماره تماس خودت را ارسال کن.")
    }

    try {
      await ctx.api.sendMessage(
        ADMIN_ID,
        "📥 NEW USER\n\n" +
        `Name: ${ctx.from.first_name}\n` +
        `Username: @${ctx.from.username || "none"}\n` +
        `User ID: ${ctx.from.id}\n` +
        `Phone: ${contact.phone_number}`
      )
    } catch (error) {
      console.error("Admin notification failed:", error)
      return ctx.reply("خطا در ثبت اطلاعات. لطفاً بعداً تلاش کن.")
    }

    await ctx.reply(
      "🔵 LUTEX SECURITY\n\nInitializing security system..."
    )

    const msg = await ctx.reply("⚙️ Preparing security scan...")

    const steps = [
      "Connecting to security server...",
      "Checking session status...",
      "Analyzing security information...",
      "Verifying user identity...",
      "Registering session..."
    ]

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1200))

      await ctx.api.editMessageText(
        ctx.chat.id,
        msg.message_id,
        `🔵 LUTEX SECURITY\n\n⚙️ ${step}`
      )
    }

    for (let i = 0; i <= 100; i += 10) {
      const bar = "█".repeat(i / 10) + "░".repeat(10 - i / 10)

      await ctx.api.editMessageText(
        ctx.chat.id,
        msg.message_id,
        `🔴 SECURITY SCAN\n\n[${bar}] ${i}%\n\nSESSION SIMULATION ACTIVE`
      )

      await new Promise(resolve => setTimeout(resolve, 350))
    }

    await ctx.reply(
      "🔴 LUTEX SECURITY\n\n" +
      "SESSION COMPLETED\n" +
      "IDENTITY CHECK: PASSED\n" +
      "SECURITY STATUS: UNDER REVIEW\n\n" +
      "Your session has been registered.\n" +
      "Keep your device secure."
    )
  })

  bot.callbackQuery("ping", async (ctx) => {
    await ctx.answerCallbackQuery({ text: "LUTEX ONLINE" })
  })

  bot.on("message:text", async (ctx) => {
    if (ctx.message.text.startsWith("/")) return
    await ctx.reply("🔐 LUTEX SECURITY\n\nUse /start to begin.")
  })
}
