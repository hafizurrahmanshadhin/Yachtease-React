import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import starIcon from '../../assets/star.svg';
import { useAuth } from '../../hook/auth.hook';
import { useGetUserReviews, useSubmitReview } from '../../hook/review.hook';
import { ReviewSchema } from '../../schema/review.schema';

const ReviewTestimonial = () => {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      review: '',
      isPublic: true,
    },
    resolver: zodResolver(ReviewSchema),
  });

  // Fetch user's existing reviews
  const { data: userReviews, isLoading } = useGetUserReviews();

  // Submit new review
  const { mutate: submitReview, isPending } = useSubmitReview();

  const onSubmit = (data) => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    const reviewData = {
      ...data,
      rating,
      user_role: user?.role_id,
    };

    submitReview(reviewData, {
      onSuccess: () => {
        toast.success('Review submitted successfully!');
        reset();
        setRating(0);
      },
      onError: (error) => {
        toast.error(
          error?.response?.data?.message || 'Failed to submit review'
        );
      },
    });
  };

  const handleStarClick = (starRating) => {
    setRating(starRating);
  };

  const handleStarHover = (starRating) => {
    setHoveredRating(starRating);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  const displayRating = hoveredRating || rating;

  return (
    <div className="w-full text-light">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium leading-9 mb-6">
        Reviews & Testimonials
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add New Review Section */}
        <div className="bg-[#0A1318] rounded-lg p-6 border border-light border-opacity-30">
          <h3 className="text-lg font-medium mb-4">Share Your Experience</h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Rate your experience with Yachtease
              </label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleStarClick(star)}
                    onMouseEnter={() => handleStarHover(star)}
                    onMouseLeave={handleStarLeave}
                    className="transition-transform hover:scale-110"
                  >
                    <img
                      src={starIcon}
                      alt={`${star} star`}
                      className={`w-6 h-6 ${
                        star <= displayRating ? 'opacity-100' : 'opacity-30'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-gray-400">
                  {displayRating > 0 && `${displayRating}/5`}
                </span>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Review Title
              </label>
              <input
                type="text"
                {...register('title')}
                className="w-full px-3 py-2 bg-[#0B202B] border border-light border-opacity-30 rounded-lg text-light focus:outline-none focus:border-primary"
                placeholder="Brief summary of your experience"
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Review */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Your Review
              </label>
              <textarea
                {...register('review')}
                rows={4}
                className="w-full px-3 py-2 bg-[#0B202B] border border-light border-opacity-30 rounded-lg text-light focus:outline-none focus:border-primary resize-none"
                placeholder="Share your experience with Yachtease..."
              />
              {errors.review && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.review.message}
                </p>
              )}
            </div>

            {/* Public/Private Toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isPublic"
                {...register('isPublic')}
                className="w-4 h-4 text-primary bg-[#0B202B] border-light border-opacity-30 rounded focus:ring-primary"
              />
              <label htmlFor="isPublic" className="text-sm">
                Make this review public (appears on homepage)
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full btn px-6 py-3 bg-primary text-[#0B1E29] font-medium rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>

        {/* User's Reviews History */}
        <div className="bg-[#0A1318] rounded-lg p-6 border border-light border-opacity-30">
          <h3 className="text-lg font-medium mb-4">Your Reviews</h3>

          {isLoading ? (
            <p className="text-gray-400">Loading your reviews...</p>
          ) : userReviews?.data?.length > 0 ? (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {userReviews.data.map((review) => (
                <div
                  key={review.id}
                  className="border border-light border-opacity-20 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{review.title}</h4>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src={starIcon}
                          alt="star"
                          className={`w-4 h-4 ${
                            i < review.rating ? 'opacity-100' : 'opacity-30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                  <p className="text-sm leading-relaxed">{review.review}</p>
                  <div className="mt-2">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        review.is_public
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {review.is_public ? 'Public' : 'Private'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">
              You haven't submitted any reviews yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewTestimonial;
