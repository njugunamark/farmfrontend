import { createRouter, createWebHistory } from 'vue-router'
import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import login from '@/components/login.vue'
import NaVBar from '@/components/NaVBar.vue'
import Product from '@/components/Product.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Profile from '@/components/Profile.vue'
import SellerView from '@/components/SellerView.vue'
import SignUp from '@/components/SignUp.vue'
import { components } from 'vuetify/dist/vuetify.js'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
   {
    path: `/`,
     component: Home
  }, 
  {
    path: `/admin`,
     component: Admin
  },
  {
    path: `/login`,
     component: login
  },
  {
    path: `/product`,
     component: Product
  },
  {
    path: `/product_details`,
     component: ProductDetails
  },
  {
    path: `/profile`,
     component: Profile
  },
  {
    path: `/sellerview`,
     component: SellerView
  },
  {
    path: `/sign_up`,
     component: SignUp
  },


  ],
})

export default router
