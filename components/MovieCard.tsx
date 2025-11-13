import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

//! chatgpt kata data dari props. apa benda props?
const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  console.log(poster_path);
  return (
    //todo link bila user tekan movie
    <Link href={`/movies/${id}`} asChild>
      {/*//todo untuk membuatkan movie boleh di press  */}
      <TouchableOpacity className="w-[30%]">
        <Image
          //todo poster movie
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : `https:placehold.co/600x400/1a1a1a/ffffff.png`,
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        {/*//todo tajuk movie */}
        <Text className="text-sm font-bold text-white mt-2">{title}</Text>
        <View className="flex-row items-center justify-start gap-x-1">
          <Image src={icons.star} className="size-4" />
          <Text>{Math.round(vote_average / 2)}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
