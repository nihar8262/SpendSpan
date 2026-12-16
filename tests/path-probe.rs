// Read-only diagnostic for Windows canonical path components.
use std::{fs::OpenOptions,path::PathBuf};
use std::os::windows::fs::OpenOptionsExt;
fn main(){let path=std::fs::canonicalize(".").unwrap();println!("Canonical: {}",path.display());let mut current=PathBuf::new();for part in path.components(){current.push(part);println!("Component {:?}; absolute {}; metadata {:?}",part,current.is_absolute(),std::fs::symlink_metadata(&current).map(|m|m.is_dir()));}for parent in path.ancestors(){println!("Pin {}: {:?}",parent.display(),OpenOptions::new().read(true).share_mode(3).custom_flags(0x02000000|0x00200000).open(parent).map(|_|()));}}
