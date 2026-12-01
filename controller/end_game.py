import search_player
from model import stats
from model import score

def end_game():

    if search_player.session_verifier():
        id_player = search_player.current_player["id"]
        new_points = search_player.current_player["score"] + score.score_points
    
        search_player.current_player["score"] = new_points
        stats.update_player(
        player_id=id_player, 
        orbs=search_player.current_player["orbs"], 
        streak=search_player.current_player["streak"], 
        score=new_points
    )

    return