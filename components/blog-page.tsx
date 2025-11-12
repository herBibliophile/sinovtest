"use client"

import { Heart, MessageCircle, Share2, CalendarDays, Eye } from "lucide-react"
import { useState } from "react"

const blogPosts = [
  {
    id: 1,
    title: "Ta'lim tizimida yangi o'zgarishlar",
    excerpt: "Ta'lim tizimida yangi o'zgarishlar",
    content:
      "2025-yilda ta'lim tizimida amalga oshiriladigan yangi o'zgarishlar va ularning o'qituvchilar attestatsiyasiga ta'siri haqida batafsil ma'lumot.",
    author: "Sinov jamoasi",
    date: "2025-10-10",
    category: "Ta'lim Tizimi",
    likes: 24,
    views: 240,
    image: "/education-system.jpg",
  },
  {
    id: 2,
    title: "Attestatsiyaga qanday tayyorlanish kerak?",
    excerpt: "O'qituvchilar attestatsiyasiga samarali tayyorgarlik",
    content:
      "O'qituvchilar attestatsiyasiga samarali tayyorgarlik ko'rish bo'yicha amaliy maslahatlar va foydali tavsiyalar.",
    author: "Dilnoza Hasanova",
    date: "2025-10-08",
    category: "Attestatsiya",
    likes: 18,
    views: 180,
    image: "/attestation-preparation.jpg",
  },
  {
    id: 3,
    title: "Onlayn testlar: afzalliklari va imkoniyatlari",
    excerpt: "Zamonaviy onlayn test platformalarining imkoniyatlari",
    content:
      "Zamonaviy onlayn test platformalarining o'qituvchilar uchun qanday imkoniyatlar yaratishi va ulardan qanday foydalanish mumkinligi.",
    author: "Rustam Karimov",
    date: "2025-10-05",
    category: "Onlayn Testlar",
    likes: 32,
    views: 320,
    image: "/online-testing.jpg",
  },
  {
    id: 4,
    title: "Ingliz tili o'qituvchilari uchun yangi standartlar",
    excerpt: "Chet tili o'qituvchilari uchun yangi kasbiy standartlar",
    content:
      "Chet tili o'qituvchilari uchun joriy etilgan yangi kasbiy standartlar va ularning talablari haqida to'liq ma'lumot.",
    author: "Malika Abdullayeva",
    date: "2025-10-03",
    category: "Chet Tili",
    likes: 15,
    views: 150,
    image: "/english-standards.jpg",
  },
  {
    id: 5,
    title: "Maktabgacha ta'lim: zamonaviy yondashuvlar",
    excerpt: "Maktabgacha ta'lim muassasalarida zamonaviy metodlar",
    content: "Maktabgacha ta'lim muassasalarida qo'llaniladigan zamonaviy pedagogik texnologiyalar va metodlar.",
    author: "Nodira Rahimova",
    date: "2025-10-01",
    category: "Maktabgacha Ta'lim",
    likes: 21,
    views: 210,
    image: "/preschool-education.jpg",
  },
  {
    id: 6,
    title: "Raqamli ta'lim: kelajak bugundan boshlanadi",
    excerpt: "Ta'lim jarayonida raqamli texnologiyalardan foydalanish",
    content: "Ta'lim jarayonida raqamli texnologiyalardan foydalanish va ularning samaradorligini oshirish yo'llari.",
    author: "Aziz Tursunov",
    date: "2025-09-28",
    category: "Raqamli Ta'lim",
    likes: 27,
    views: 270,
    image: "/digital-education.jpg",
  },
]

export function BlogPage() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 animate-in fade-in duration-500">
        <h1 className="text-4xl font-bold mb-3 text-foreground">Blog</h1>
        <p className="text-lg text-muted-foreground">Ta'lim sohasidagi so'nggi yangiliklar va foydali maqolalar</p>
      </div>

      <div className="grid gap-6">
        {blogPosts.map((post, index) => (
          <article
            key={post.id}
            className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 animate-in fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <CalendarDays className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString("uz-UZ")}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground hover:text-primary transition-colors cursor-pointer">
                {post.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.content}</p>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground font-medium">by {post.author}</div>
                <div className="flex items-center gap-5">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Eye className="w-4 h-4" />
                    {post.views}
                  </div>
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1 text-xs transition-all duration-300 ${
                      likedPosts.includes(post.id) ? "text-red-500" : "text-muted-foreground hover:text-red-500"
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={likedPosts.includes(post.id) ? "currentColor" : "none"} />
                    {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                  </button>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
