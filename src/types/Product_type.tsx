export interface Iproduct {
  id: number
  name: string
  image: string
  muscleGroups: string[]
  equipment: string
  difficulty: string
  duration: number
  caloriesBurned: number
  sets: number
  reps: string
  rating: number
  description: string
  instructions: string[]
}


export interface Iproductcontext{
  todayplan:Iproduct[],
  save:Iproduct[],
  settodayplan:React.Dispatch<React.SetStateAction<Iproduct[]>>
 setsave:React.Dispatch<React.SetStateAction<Iproduct[]>>

}