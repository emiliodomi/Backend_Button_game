from model import stats

current_player = None

def login(username: str):
    global current_player

    player_info = stats.get_player_by_name(username)

    if player_info is not None:
        current_player = player_info
    else:
        new_id = stats.insert_player(name=username)
        current_player = stats.get_player_by_name(username)

    return current_player

def session_verifier():
    if current_player is None:
        return False
    return True