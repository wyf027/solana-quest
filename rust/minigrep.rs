//! Build: rustc --edition=2024 minigrep.rs
//! Run:   IGNORE_CASE=1 ./minigrep rust notes.txt
//! Test:  rustc --edition=2024 --test minigrep.rs -o tests && ./tests
use std::{env, fs, process::ExitCode};

fn search<'a>(query: &str, text: &'a str, ignore_case: bool) -> Vec<&'a str> {
    if ignore_case {
        let needle = query.to_lowercase();
        text.lines()
            .filter(|line| line.to_lowercase().contains(&needle))
            .collect()
    } else {
        text.lines().filter(|line| line.contains(query)).collect()
    }
}

fn run() -> Result<(), String> {
    let args: Vec<_> = env::args_os().skip(1).collect();
    let [query, path] = args.as_slice() else {
        return Err("用法：minigrep <关键词> <文件路径>".into());
    };
    let query = query.to_str().ok_or("关键词需要是 Unicode 文本")?;
    let text = fs::read_to_string(path).map_err(|err| format!("无法读取文件：{err}"))?;
    let ignore_case = env::var("IGNORE_CASE").as_deref() == Ok("1");
    for line in search(query, &text, ignore_case) {
        println!("{line}");
    }
    Ok(())
}

fn main() -> ExitCode {
    match run() {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("{error}");
            ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::search;

    #[test]
    fn case_sensitive() {
        assert_eq!(search("rust", "Rust\nrustacean", false), ["rustacean"]);
    }
    #[test]
    fn retains_original_lines() {
        assert_eq!(search("rUst", "Rust\r\nRUST\nCargo", true), ["Rust", "RUST"]);
    }
    #[test]
    fn unicode_and_empty_file() {
        assert_eq!(search("船", "飞船\n矿石\n船长", false), ["飞船", "船长"]);
        assert!(search("船", "", true).is_empty());
    }
    #[test]
    fn no_hits() {
        assert!(search("rust", "Cargo", false).is_empty());
    }
}
