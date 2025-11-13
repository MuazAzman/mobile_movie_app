import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

//todo Ini adalah Hook function
//todo hook mesti berada paling atas kod
export default function Index() {
  const router = useRouter();

  //todo kod ini untuk dapatkan movies. ia menggunakan useFetch daripada useFetch.ts dan menggunakan fetchMovies daripada api.ts
  //todo data di set menjadi movies.
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() =>
    fetchMovies({
      query: "",
    })
  );

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      <ScrollView
        className="flex-1 px-5"
        //todo untuk hilangkan scrollbar di tepi
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {/*//todo ini untuk movie loading */}
        {moviesLoading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            className="mt-10 self-center"
          />
        ) : //todo ini untuk error jika data tiada atau tidak berjaya
        moviesError ? (
          <Text>Error: {moviesError?.message}</Text>
        ) : (
          //todo ini untuk display movie
          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
            />

            <>
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies
              </Text>
              <FlatList
                //todo kod ini untuk data daripada database
                data={movies}
                //todo kod ini untuk display data satu per satu daripada database TMDB
                //todo kod {...item} untuk display semua berkenaan movie tersebut contoh id, title, poster
                renderItem={({ item }) => <MovieCard {...item} />}
                //todo keyExtractor untuk menggunakan id berdasarkan id data dalam database TMDB
                keyExtractor={(item) => item.id.toString()}
                //todo kod untuk column
                numColumns={3}
                //todo kod untuk wrap column
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                scrollEnabled={false}
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
