<script setup>

</script>

<template>
   <v-container>
        <v-row>
            <v-col md="2">
                <v-btn icon="mdi-arrow-left" color="primary" to="/books" class="ma-12"></v-btn>
            </v-col>
            <v-col md="10">
                 <div class="text-display-medium mb-12 mt-12 text-center">
                    Book Title 
                 </div>
            </v-col>
        </v-row>
        
        <v-row>
            <v-col md="6">
            <v-card>
                <v-img class="align-end text-white" height="400" src="/angels-in-hell.jpg"  ></v-img>
            </v-card>
            </v-col>
            <v-col md="6">
                <v-card height="400" color="primary">
                    <v-card-item>
                        <v-card-title class="mb-4">Book Title</v-card-title>
                        <v-chip class="mb-4"> genre </v-chip>
                            <v-row>
                                <v-col md="4">
                                    <v-rating model-value="4" :size="24" readonly ></v-rating>
                                </v-col>
                                <v-col md="6">
                                    <v-btn color="lime-lighten-2" variant="outlined" density="compact" readonly > In Stock</v-btn>
                                </v-col>
                            </v-row>
                        <v-card-text> long text description </v-card-text>
                        <v-card-subtitle>Ksh Price</v-card-subtitle>
                        <v-card-text> 
                            <v-row>                  
                                <v-col md="4">Quantity</v-col>
                                <v-col md="6">
                                    <v-number-input control-variant="split" density="compact" :min="1" :max="10" > </v-number-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card-item>
                    <v-card-actions>
                        <v-btn elevation="4" variant="elevated" > Add to Cart </v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
   </v-container>
</template>