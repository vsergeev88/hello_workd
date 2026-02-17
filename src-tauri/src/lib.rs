use serde::Serialize;
use std::sync::Mutex;

#[derive(Default)]
struct ClickerState {
    count: i64,
    best: i64,
}

#[derive(Serialize)]
struct ClickerStats {
    count: i64,
    best: i64,
}

#[tauri::command]
fn get_stats(state: tauri::State<'_, Mutex<ClickerState>>) -> ClickerStats {
    let state = state.lock().unwrap();
    ClickerStats {
        count: state.count,
        best: state.best,
    }
}

#[tauri::command]
fn increment(state: tauri::State<'_, Mutex<ClickerState>>, value: i64) -> ClickerStats {
    let mut state = state.lock().unwrap();
    state.count += value;
    if state.count > state.best {
        state.best = state.count;
    }
    ClickerStats {
        count: state.count,
        best: state.best,
    }
}

#[tauri::command]
fn decrement(state: tauri::State<'_, Mutex<ClickerState>>, value: i64) -> ClickerStats {
    let mut state = state.lock().unwrap();
    state.count -= value;
    ClickerStats {
        count: state.count,
        best: state.best,
    }
}

#[tauri::command]
fn reset(state: tauri::State<'_, Mutex<ClickerState>>) -> ClickerStats {
    let mut state = state.lock().unwrap();
    state.count = 0;
    ClickerStats {
        count: state.count,
        best: state.best,
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(Mutex::new(ClickerState::default()))
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![get_stats, increment, decrement, reset])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
