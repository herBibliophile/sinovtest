"use client"

import { MapPin, Phone, Mail } from "lucide-react"

export function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Aziza Karimova",
      role: "Loyiha rahbari",
    },
    {
      id: 2,
      name: "Rustam Tursunov",
      role: "Texnik direktor",
    },
    {
      id: 3,
      name: "Dilnoza Hasanova",
      role: "Ta'lim bo'yicha mutaxassis",
    },
    {
      id: 4,
      name: "Jasur Rahimov",
      role: "Dasturchi",
    },
  ]

  const stats = [
    { number: "50,000+", label: "Faol foydalanuvchilar" },
    { number: "200+", label: "Mavjud testlar" },
    { number: "500,000+", label: "O'tkazilgan testlar" },
    { number: "94%", label: "Muvaffaqiyat darajasi" },
  ]

  const values = [
    {
      title: "Sifat",
      description: "Barcha testlar Ta'lim vazirligi standartlariga muvofiq tayyorlanadi va doimiy yangilanib boriladi.",
    },
    {
      title: "Rivojlanish",
      description: "Platformamiz doimiy ravishda yangi funksiyalar va imkoniyatlar bilan boyitilmoqda.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-in fade-in duration-500 mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Biz haqimizda</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Sinov - O'zbekistondagi o'qituvchilar uchun zamonaviy onlayn test platformasi. Biz ta'lim xodimlarining
            kasbiy rivojlanishiga hissa qo'shamiz.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 text-center animate-in fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div
            className="bg-card border border-border rounded-lg p-8 animate-in fade-in"
            style={{ animationDelay: "200ms" }}
          >
            <h2 className="text-2xl font-bold mb-4 text-foreground">Bizning qadriyatlarimiz</h2>
            <div className="space-y-4">
              {values.map((value, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="bg-card border border-border rounded-lg p-8 animate-in fade-in"
            style={{ animationDelay: "250ms" }}
          >
            <h2 className="text-2xl font-bold mb-4 text-foreground">Maqsadimiz</h2>
            <p className="text-muted-foreground mb-6">
              O'qituvchilarning kasbiy tayyorgarligini oshirish va attestatsiya jarayonini soddalashtirishga yordam
              berish.
            </p>
            <h3 className="font-semibold text-foreground mb-3">Jamoamiz</h3>
            <p className="text-sm text-muted-foreground">
              Ta'lim va texnologiya sohasidagi tajribali mutaxassislar jamoasi sizning muvaffaqiyatingiz uchun ishlaydi.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-foreground">Bizning jamoa</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {team.map((member, index) => (
              <div
                key={member.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 mb-4"></div>
                <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div
          className="bg-card border border-border rounded-lg p-8 animate-in fade-in"
          style={{ animationDelay: "400ms" }}
        >
          <h2 className="text-2xl font-bold mb-8 text-foreground">Biz bilan bog'laning</h2>
          <p className="text-muted-foreground mb-6">Savollaringiz bormi? Biz bilan bog'lanishdan tortinmang!</p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <a href="mailto:info@sinov.uz" className="text-foreground hover:text-primary transition-colors">
                info@sinov.uz
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <a href="tel:+998711234567" className="text-foreground hover:text-primary transition-colors">
                +998 71 123 45 67
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-foreground">Toshkent, O'zbekiston</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
