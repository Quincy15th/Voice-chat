import { Router } from "express";
import { protectedRoute } from "../middleware/authMiddleware.js";
<<<<<<< HEAD
import { markReminderAsDone } from "../repository/reminderRepository.js";

const router = Router();

=======
import { markReminderAsDone, findDueReminders, markReminderAsNotified } from "../repository/reminderRepository.js";

const router = Router();


router.get("/due", protectedRoute, async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();


    const allDue = await findDueReminders(now);
    const userDue = allDue.filter(r => r.userId === userId);

    // Đánh dấu đã thông báo để không hiện lại ở lần poll sau (trừ khi user chưa tắt trên UI)
    for (const r of userDue) {
      await markReminderAsNotified(r.id);
    }

    return res.json(userDue);
  } catch (error) {
    console.error("Error fetching due reminders:", error);
    return res.status(500).json([]);
  }
});

>>>>>>> 6f7925b (hoan thien tinh nang)
/**
 * @swagger
 * /api/reminders/{id}/acknowledge:
 *   post:
 *     summary: Xác nhận đã nhận nhắc nhở
 *     tags: [Reminders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID của nhắc nhở
 *     responses:
 *       200:
 *         description: Xác nhận thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Reminder marked as done"
 *       404:
 *         description: Không tìm thấy nhắc nhở hoặc đã được xử lý
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Reminder not found or already processed"
 *       401:
 *         description: Chưa xác thực
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Lỗi server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// Mark reminder as done (acknowledge notification)
router.post("/:id/acknowledge", protectedRoute, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const success = await markReminderAsDone(userId, parseInt(id, 10));

    if (success) {
      return res.json({
        success: true,
        message: "Reminder marked as done",
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "Reminder not found or already processed",
      });
    }
  } catch (error) {
    console.error("Error acknowledging reminder:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

export default router;
