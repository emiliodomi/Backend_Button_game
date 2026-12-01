import search_player
from model import stats

def end_game():

    if search_player.session_verifier():
        id_player = search_player.current_player["id"]
        new_points = search_player.current_player["score"] + 50
    
    # Actualizas tanto la variable en memoria como la base de datos
    search_player.current_player["score"] = new_points
    stats.update_player(
        player_id=id_player, 
        orbs=search_player.current_player["orbs"], 
        streak=search_player.current_player["streak"], 
        score=new_points
    )

    return