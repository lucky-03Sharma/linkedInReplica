import {Router} from "express";
import multer from "multer";
import { activeCheck , createPost , getAllPosts , deletePost , increment_like , get_comments_by_post , commentPost , delete_comment} from "../controllers/posts.controller.js";
const router = Router();
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
})
const upload = multer({storage: storage})
router.route('/').get(activeCheck);
router.delete('/delete_post', deletePost);
router.post('/post', upload.single('media'), createPost);
router.get('/posts', getAllPosts);
router.post('/increment_like', increment_like);
router.post('/comment', commentPost);
router.get('/get_comments', get_comments_by_post);
router.delete('/delete_comment', delete_comment);


export default router;