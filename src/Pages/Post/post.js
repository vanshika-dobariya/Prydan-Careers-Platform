import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'
import { LinkedInEmbed } from 'react-social-media-embed'
import './Post.css';

function Post() {
    return (
        <>
            <Container style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="post">
                    <LinkedInEmbed
                        className="post"
                        url="https://www.linkedin.com/embed/feed/update/urn:li:share:6959738442960236544"
                        width={360}
                        height={750}
                    />
                </div>
            </Container>

            <Container>
                <Row>
                    <Col>
                        <Card>
                            <Card.Img src='' />
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default Post