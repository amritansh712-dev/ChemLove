import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useInteractiveLabLogic = () => {
    const [reactions, setReactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReactions = async () => {
            try {
                setLoading(true);
                const result = await pb.collection('reactions').getList(1, 100, {
                    $autoCancel: false
                });
                setReactions(result.items || []);
            } catch (err) {
                console.error('Failed to fetch reactions:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReactions();
    }, []);

    const logAttempt = async (reactionId, success) => {
        if (pb.authStore.isValid) {
            try {
                await pb.collection('user_attempts').create({
                    userId: pb.authStore.model.id,
                    reactionId: reactionId,
                    attemptType: 'drag_drop',
                    success: success
                }, { $autoCancel: false });
            } catch (err) {
                console.error('Failed to log attempt:', err);
            }
        }
    };

    return { reactions, loading, error, logAttempt };
};