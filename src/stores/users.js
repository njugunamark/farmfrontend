import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users',  {
   state: () => {
        const users= {
            0:{
            id: 1,
            firstname: "Jane",
            lastnamne: "Doe",
            email: "Jane@example.com",
            phonenumber: "0722917837",
            location: "Westlands",
            address: "Riversisde"
            },
            1:{
            id: 2,
            firstname: "James",
            lastnamne: "Kiria",
            email: "James12@ggmail.com",
            phonenumber: "0722789456",
            location: "Eastliegh",
            address: "123 East",
            },
            2:{
            id: 3,
            firstname: "Joseph",
            lastnamne: "Doe",
            email: "Josephd@gmail.com",
            phonenumber: "0733456123",
            location: "Westlands",
            address: "Ojijo road",
            },
            3:{
            id: 4,
            firstname: "Mbugua",
            lastnamne: "Kahoro",
            email: "MK21@gmail.com",
            phonenumber: "0711456987",
            location: "Kilimani",
            address: "K1 Street",
            },
            4:{
            id: 5,
            firstname: "Kimani",
            lastnamne: "mugambi",
            email: "KimaniMugambi2@gmail.com",
            phonenumber: "0777789456",
            location: "Buruburu",
            address: "Sioni Street",
            },
            5:{
            id: 6,
            firstname: "Ann",
            lastnamne: "Wambe",
            email: "Wambeann@gmail..com",
            phonenumber: "0799456123",
            location: "Muthaiga",
            address: "Ole Road",
            }
        }
        return{
            users
        }
   },
   actions:{
       updateCart(payload) {
           this.cart.push(payload)
           console.log(payload)
       },
   },
   persist: true,
})