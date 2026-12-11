INSERT INTO projects(title,video_url,thumbnail_url,description,published,sort_order,updated_at)
SELECT '[TEST] Big Buck Bunny — Video Playback',
       'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
       '',
       '임시 테스트 프로젝트입니다. YouTube 썸네일 자동 표시와 프로젝트 상세 플레이어 작동을 확인하기 위한 샘플 영상입니다. 실제 포트폴리오 작품을 등록하기 전에 관리자 페이지에서 삭제하세요.',
       1,
       999,
       CURRENT_TIMESTAMP
WHERE NOT EXISTS (
  SELECT 1 FROM projects WHERE title='[TEST] Big Buck Bunny — Video Playback'
);
