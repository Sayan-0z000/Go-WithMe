import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// 1. ADD THIS FUNCTION: This is what the "My Trips" page uses to find your data.
// It must be named GetUserTrips (with a Capital G) to match your frontend code.
export const GetUserTrips = query({
    args: {
        uid: v.id('UserTable'),
    },
    handler: async (ctx, args) => {
        return await ctx.db
            .query('TripDetailTable')
            .filter((q) => q.eq(q.field('uid'), args.uid))
            .collect();
    }
});

// 2. KEEP THIS: This saves the trips you generate.
export const CreateTripDetail = mutation({
    args: {
        tripId: v.string(),
        uid: v.id('UserTable'),
        tripDetail: v.any()
    },
    handler: async (ctx, args) => {
        const result = await ctx.db.insert('TripDetailTable', {
            tripDetail: args.tripDetail,
            tripId: args.tripId,
            uid: args.uid
        });
    }
});

// 3. KEEP THIS: This is for the View Trip page (where you were at 4:13:12).
export const GetTripById = query({
    args: {
        uid: v.id('UserTable'),
        tripid: v.string()
    },
    handler: async (ctx, args) => {
        const result = await ctx.db.query('TripDetailTable').filter(q => q.and(
            q.eq(q.field('uid'), args.uid),
            q.eq(q.field('tripId'), args?.tripid)
        )).collect();

        return result[0];
    }
})

