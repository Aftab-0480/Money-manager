const jwt = require('jsonwebtoken');

const jwtAuthMiddleware = async (req, res, next)=> {
    const authorization = req.headers.authorization;
    if(!authorization) return res.status(401).json({error: 'Token Not Found'});
    const token = req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({error: 'Unauthorized'});
    try{
        const decoded = jwt.verify(token, process.env.jwt_secret);
        req.user = decoded;
        next();
    }catch(err){
        console.log(err);
        res.status(401).json({error: 'Invalid Token'});
    }

}

const generateToken = (userData)=>{
    return jwt.sign(userData, process.env.jwt_secret, {expiresIn: 18000});
}

module.exports = ({jwtAuthMiddleware, generateToken});