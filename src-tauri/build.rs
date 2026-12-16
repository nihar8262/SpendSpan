fn main() {
    println!("cargo:rerun-if-changed=../assets/Omni Drop Logo.png");
    let source = std::fs::File::open("../assets/Omni Drop Logo.png").unwrap();
    let mut decoder = png::Decoder::new(std::io::BufReader::new(source));
    decoder.set_transformations(png::Transformations::EXPAND | png::Transformations::STRIP_16);
    let mut reader = decoder.read_info().unwrap();
    let mut source_pixels = vec![0; reader.output_buffer_size().unwrap()];
    let info = reader.next_frame(&mut source_pixels).unwrap();
    assert_eq!(info.color_type, png::ColorType::Rgba);
    let source_pixels = &source_pixels[..info.buffer_size()];
    let edge = info.width.min(info.height);
    let crop = edge * 9 / 10;
    let left = (info.width - crop) / 2;
    let top = (info.height - crop) / 2;
    let scaled = |size: u32| -> Vec<u8> {
        let mut pixels = Vec::with_capacity((size * size * 4) as usize);
        for y in 0..size {
            for x in 0..size {
                let sx = left + x * crop / size;
                let sy = top + y * crop / size;
                let index = ((sy * info.width + sx) * 4) as usize;
                pixels.extend_from_slice(&source_pixels[index..index + 4]);
            }
        }
        pixels
    };
    let icons = std::path::Path::new("icons");
    std::fs::create_dir_all(icons).unwrap();
    let png_pixels = scaled(256);
    let mut png_bytes = Vec::new();
    {
        let mut encoder = png::Encoder::new(&mut png_bytes, 256, 256);
        encoder.set_color(png::ColorType::Rgba);
        encoder.set_depth(png::BitDepth::Eight);
        encoder
            .write_header()
            .unwrap()
            .write_image_data(&png_pixels)
            .unwrap();
    }
    write_changed(&icons.join("icon.png"), &png_bytes);
    let mut directory = ico::IconDir::new(ico::ResourceType::Icon);
    for size in [16, 32, 48, 256] {
        directory.add_entry(
            ico::IconDirEntry::encode(&ico::IconImage::from_rgba_data(size, size, scaled(size)))
                .unwrap(),
        );
    }
    let mut ico_bytes = Vec::new();
    directory.write(&mut ico_bytes).unwrap();
    write_changed(&icons.join("icon.ico"), &ico_bytes);
    tauri_build::build()
}
fn write_changed(path: &std::path::Path, bytes: &[u8]) {
    if std::fs::read(path).ok().as_deref() != Some(bytes) {
        std::fs::write(path, bytes).unwrap();
    }
}
