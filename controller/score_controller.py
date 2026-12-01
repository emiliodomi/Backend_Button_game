from model import score
from model import stats

scored_points = score.score_points = 0

def give_points(points_gived: int):
   score.score_points += points_gived
   scored_points = score.score_points
   print("points + ", scored_points)
   return scored_points

def new_hig_score():
    if (scored_points > score.max_score):
        score.max_score = scored_points
        print(stats.update_player(1,10,4,250))
        print("new" + scored_points)
    return
    
   