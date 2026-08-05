import { ShowTime } from "@/features/booking/types";
import { MovieDetails } from "@/features/movieDetails/types";

export type RootStackParamList = {
  MainTabs: undefined;
  MovieDetails: {
    movieId: number;
  };
   Booking: {
    movie: MovieDetails;
  };

  SeatMap: {
    movie: MovieDetails;
    date: string;
    showTime: ShowTime;
  };

  Trailer: {
    movieId: number;
    title: string;
  };
  SeatSelection: {
    movieId: number;
  };
};

export type BottomTabParamList = {
  Dashboard: undefined;
  Watch: undefined;
  MediaLibrary: undefined;
  More: undefined;
};