import React from 'react';

import teamImage1 from '../assets/images/team-member-bessi.jpg'; // Bessicooper - CEO
import teamImage2 from '../assets/images/team-member-jane.jpg'; // JaneCooper - General Manager
import teamImage3 from '../assets/images/team-member-robert.jpg'; // RobertAxe - Sales executive

const teamMembers = [
    { name: 'Bessi Cooper', role: 'CEO', image: teamImage1 },
    { name: 'Jane Cooper', role: 'General Manager', image: teamImage2 },
    { name: 'Robert Axe', role: 'Sales executive', image: teamImage3 },
];

const OurTeam = () => {
    return (
        <section className="our-team-section py-5">
            <div className="container">

                {/* Heading Section */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-12">
                        <p className="team-small-heading">Our team</p>
                        <h2 className="team-main-title">Meet The Passionate</h2>
                        <h3 className="team-subtitle-green">Team Behind Our Success</h3>
                    </div>
                </div>

                {/* Team Member Cards */}
                <div className="row justify-content-center">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="col-12 col-md-4 mb-4 team-member-col">
                            <div className="team-card text-center">

                                {/* Image */}
                                <div className="team-image-wrapper">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="img-fluid team-member-image"
                                    />
                                </div>

                                {/* Details */}
                                <div className="team-details-box">
                                    <h4 className="team-member-name">{member.name}</h4>
                                    <p className="team-member-role">{member.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurTeam;