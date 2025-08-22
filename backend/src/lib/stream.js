import { StreamChat } from 'stream-chat';
import 'dotenv/config';

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
    console.error("Stream API Key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (user) => {
    try {
        if (!user.id) throw new Error("Stream user 'id' is required");

        await streamClient.upsertUsers([{
            id: user.id,
            name: user.name || '',
            image: user.image || ''
        }]);

        console.log(`Stream user ${user.id} upserted`);
        return user;
    } catch (error) {
        console.error("Error upserting Stream user:", error);
        throw error;
    }
};

export const generateStreamToken = (userId) => {
   try {
     const userIdStr = userId.toString();
    return streamClient.createToken(userIdStr);
   } catch (error) {
    console.error("Error generating Stream token:", error)
    
   }
};
