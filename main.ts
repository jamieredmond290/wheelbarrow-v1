input.onButtonPressed(Button.A, function () {
    if (Wheel_OnOff == 0) {
        Wheel_OnOff = 1
    } else if (Wheel_OnOff == 1) {
        Wheel_OnOff = 0
    } else {
    	
    }
})
input.onButtonPressed(Button.AB, function () {
    if (Wheels_in_motion == 0) {
        Speed_Setting += 1
    } else if (Wheels_in_motion == 1 && Speed_Setting == 1) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(147, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else if (Setting_Direction == 1 && Wheels_in_motion == 1) {
        Speed_Setting += -1
    } else if (Setting_Direction == 0 && Wheels_in_motion == 1) {
        Speed_Setting += 1
    } else {
    	
    }
})
input.onButtonPressed(Button.B, function () {
    if (Position == 0) {
        Position = 1
        Kitronik_Robotics_Board.motorOn(Kitronik_Robotics_Board.Motors.Motor2, Kitronik_Robotics_Board.MotorDirection.Forward, 100)
        basic.pause(120)
        Kitronik_Robotics_Board.motorOff(Kitronik_Robotics_Board.Motors.Motor2)
    } else if (Position == 1) {
        Position = 0
        Kitronik_Robotics_Board.motorOn(Kitronik_Robotics_Board.Motors.Motor2, Kitronik_Robotics_Board.MotorDirection.Reverse, 100)
        basic.pause(120)
        Kitronik_Robotics_Board.motorOff(Kitronik_Robotics_Board.Motors.Motor2)
    } else {
    	
    }
})
let True_Speed = 0
let Setting_Direction = 0
let Wheels_in_motion = 0
let Wheel_OnOff = 0
let Speed_Setting = 0
let Position = 0
Position = 0
Speed_Setting = 2
Wheel_OnOff = 0
Wheels_in_motion = 0
Kitronik_Robotics_Board.motorOff(Kitronik_Robotics_Board.Motors.Motor1)
Kitronik_Robotics_Board.motorOff(Kitronik_Robotics_Board.Motors.Motor2)
basic.forever(function () {
    if (Wheels_in_motion == 1 && Speed_Setting == 5) {
        Setting_Direction = 1
    }
})
basic.forever(function () {
    if (Speed_Setting == 0) {
        Speed_Setting = 2
    }
})
basic.forever(function () {
    if (Speed_Setting <= 2) {
        Setting_Direction = 0
    }
})
basic.forever(function () {
    if (Speed_Setting > 5 && Wheels_in_motion == 1) {
        Speed_Setting = 2
    } else if (Speed_Setting > 5 && Wheels_in_motion == 0) {
        Speed_Setting = 1
    } else {
    	
    }
})
basic.forever(function () {
    if (Speed_Setting == 1) {
        basic.showLeds(`
            . . . . .
            # . . . .
            # . . . .
            # . . . .
            . . . . .
            `)
    } else if (Speed_Setting == 2) {
        basic.showLeds(`
            . . . . .
            # # . . .
            # # . . .
            # # . . .
            . . . . .
            `)
        True_Speed = 25
    } else if (Speed_Setting == 3) {
        basic.showLeds(`
            . . . . .
            # # # . .
            # # # . .
            # # # . .
            . . . . .
            `)
        True_Speed = 50
    } else if (Speed_Setting == 4) {
        basic.showLeds(`
            . . . . .
            # # # # .
            # # # # .
            # # # # .
            . . . . .
            `)
        True_Speed = 75
    } else if (Speed_Setting == 5) {
        basic.showLeds(`
            . . . . .
            # # # # #
            # # # # #
            # # # # #
            . . . . .
            `)
        True_Speed = 100
    } else {
    	
    }
})
basic.forever(function () {
    if (Wheel_OnOff == 0) {
        Kitronik_Robotics_Board.motorOff(Kitronik_Robotics_Board.Motors.Motor1)
        Wheels_in_motion = 0
    } else if (Speed_Setting == 1) {
        Kitronik_Robotics_Board.motorOn(Kitronik_Robotics_Board.Motors.Motor1, Kitronik_Robotics_Board.MotorDirection.Reverse, 25)
        Wheels_in_motion = 1
    } else if (Speed_Setting >= 2) {
        Kitronik_Robotics_Board.motorOn(Kitronik_Robotics_Board.Motors.Motor1, Kitronik_Robotics_Board.MotorDirection.Forward, True_Speed)
        Wheels_in_motion = 1
    }
})
