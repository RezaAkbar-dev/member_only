const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");

const userModel = require("../models/userModel");

passport.use(
    new LocalStrategy(
        {
            usernameField: "email"
        },
        async (email, password, done) => {
            try {
                const user = await userModel.findUserByEmailForAuth(email);

                if(!user){
                    return done(null, false);
                }

                const passwordMatch = await bcrypt.compare(password, user.password_hash);

                if (!passwordMatch) {
                    return done(null, false);
                }

                return done(null, user);
            } catch (error) {
                return done(error);             
            }
        }

    )   
)

// Menyimpan user ID ke dalam session
passport.serializeUser((user,done) => {
    done(null, user.id);
})

// Mengambil kembali data user berdasarkan ID
passport.deserializeUser(async (id, done) => {
    try {
        const user = await userModel.findUserById(id);

        if(!user){
            return done(null, false);
        }

        return done(null, user);
    } catch (error) {
        return done(error);
    }
})

module.exports = passport;