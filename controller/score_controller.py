import model.score
int scoredPoints = null

def give_points(points_gived int):
   scored_points =  model.score.score_points + points_gived
   return scored_points

def new_hig_score():
    if (scored_points > model.score.max_score){
        model.score.max_score = scored_points
    }
   return