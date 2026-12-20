//GET/api/user/

export const getUserData = async (req,res)=>{
    try {
        console.log("=== getUserData called ===");
        console.log("req.user:", req.user);
        console.log("req.user.role:", req.user?.role);
        console.log("req.user.recentSearchedCities:", req.user?.recentSearchedCities);
        
        const role = req.user.role;
        const recentSearchedCities = req.user.recentSearchedCities;
        
        console.log("Sending response - role:", role, "cities:", recentSearchedCities);
        res.json({success:true,role,recentSearchedCities})
    } catch (error) {
        console.error("getUserData error:", error);
        res.json({success:false,message:error.message})
    }
}

//store User Recent searched cities 

export const storeRecentSearchedCities = async (req,res)=>{
    try{
        const {recentSearchedCity} = req.body;
        const user = req.user;
        if(user.recentSearchedCities.length <3){
            user.recentSearchedCities.push(recentSearchedCity)
        }
        else {
            user.recentSearchedCities.shift();
            user.recentSearchedCities.push(recentSearchedCity)
        }
        await user.save();
        res.json({success: true,message: "City added"})
    } catch (error){
        res.json({success:false,message:error.message})
    }
}