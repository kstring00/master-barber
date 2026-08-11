import { business } from "@/config/business";
import { services } from "@/data/services";
import { staff } from "@/data/staff";
import { gallery, galleryCategories } from "@/data/gallery";
import { reviews, reviewThemes } from "@/data/reviews";
import { promotions } from "@/data/promotions";

import { Hero } from "@/components/Hero/Hero";
import { TrustBar } from "@/components/TrustBar/TrustBar";
import { Services } from "@/components/Services/Services";
import { Team } from "@/components/Team/Team";
import { Gallery } from "@/components/Gallery/Gallery";
import { Promotions } from "@/components/Promotions/Promotions";
import { Reviews } from "@/components/Reviews/Reviews";
import { HowItWorks } from "@/components/HowItWorks/HowItWorks";
import { Location } from "@/components/Location/Location";
import { BookingCTA } from "@/components/BookingCTA/BookingCTA";

export default function Home() {
  return (
    <main>
      <Hero business={business} />
      <TrustBar business={business} />
      <Services business={business} services={services} />
      <Team business={business} staff={staff} />
      <Gallery business={business} gallery={gallery} categories={galleryCategories} />
      <Promotions business={business} promotions={promotions} />
      <Reviews business={business} reviews={reviews} themes={reviewThemes} />
      <HowItWorks business={business} />
      <Location business={business} />
      <BookingCTA business={business} />
    </main>
  );
}
