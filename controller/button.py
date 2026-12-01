from controller import score_controller

def button_pressed():
    score_controller.give_points(10)
    print("button pressed")
    return