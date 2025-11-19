const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    image:{
        type:String,
        default:"https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60",
        set:(v) => v==="" ? "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60":v,
    },
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        },
    ],
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports=Listing;


// },{
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true }
// });

// listingSchema.virtual("imageUrl").get(function(){
//     if(typeof this.image === "string"){
//         return this.image;
//     }
//     if(this.image && typeof this.image === "object"){
//         return this.image.url;
//     }
//     return undefined;
//});

