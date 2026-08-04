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
    time: string;
  };

  Trailer: {
    movieId: number;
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