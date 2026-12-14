window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">價錢</variable>
    <variable id="var_2">付的錢</variable>
    <variable id="var_3">找零</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">價錢</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="javascript_data_input_scratch" id="blk_input5">
            <value name="TEXT">
              <shadow type="text_noquotes" id="shd6">
                <field name="TEXT"></field>
              </shadow>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set8">
                <field name="VAR" id="var_2">付的錢</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_3">找零</field>
                    <value name="VALUE">
                      <block type="math_arithmetic" id="blk_arith10">
                        <field name="OP">MINUS</field>
                        <value name="A">
                          <shadow type="math_number" id="shd11">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get" id="blk_get12">
                            <field name="VAR" id="var_2">付的錢</field>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="math_number" id="shd13">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get" id="blk_get14">
                            <field name="VAR" id="var_1">價錢</field>
                          </block>
                        </value>
                      </block>
                    </value>
                    <next>
                      <block type="javascript_data_output" id="blk_output15">
                        <value name="TEXT">
                          <shadow type="text" id="shd16">
                            <field name="TEXT"></field>
                          </shadow>
                          <block type="math_round" id="blk_round17">
                            <field name="OP">ROUNDDOWN</field>
                            <value name="NUM">
                              <shadow type="math_number" id="shd18">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith19">
                                <field name="OP">DIVIDE</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd20">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get21">
                                    <field name="VAR" id="var_3">找零</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd22">
                                    <field name="NUM">50</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set23">
                            <field name="VAR" id="var_3">找零</field>
                            <value name="VALUE">
                              <block type="math_modulo" id="blk_mod24">
                                <value name="DIVIDEND">
                                  <shadow type="math_number" id="shd25">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get26">
                                    <field name="VAR" id="var_3">找零</field>
                                  </block>
                                </value>
                                <value name="DIVISOR">
                                  <shadow type="math_number" id="shd27">
                                    <field name="NUM">50</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output" id="blk_output28">
                                <value name="TEXT">
                                  <shadow type="text" id="shd29">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="math_round" id="blk_round30">
                                    <field name="OP">ROUNDDOWN</field>
                                    <value name="NUM">
                                      <shadow type="math_number" id="shd31">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith32">
                                        <field name="OP">DIVIDE</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd33">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get34">
                                            <field name="VAR" id="var_3">找零</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd35">
                                            <field name="NUM">10</field>
                                          </shadow>
                                        </value>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set36">
                                    <field name="VAR" id="var_3">找零</field>
                                    <value name="VALUE">
                                      <block type="math_modulo" id="blk_mod37">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd38">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get39">
                                            <field name="VAR" id="var_3">找零</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd40">
                                            <field name="NUM">10</field>
                                          </shadow>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output41">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd42">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="math_round" id="blk_round43">
                                            <field name="OP">ROUNDDOWN</field>
                                            <value name="NUM">
                                              <shadow type="math_number" id="shd44">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith45">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd46">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get47">
                                                    <field name="VAR" id="var_3">找零</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd48">
                                                    <field name="NUM">5</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="variables_set_local" id="blk_set49">
                                            <field name="VAR" id="var_3">找零</field>
                                            <value name="VALUE">
                                              <block type="math_modulo" id="blk_mod50">
                                                <value name="DIVIDEND">
                                                  <shadow type="math_number" id="shd51">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get52">
                                                    <field name="VAR" id="var_3">找零</field>
                                                  </block>
                                                </value>
                                                <value name="DIVISOR">
                                                  <shadow type="math_number" id="shd53">
                                                    <field name="NUM">5</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output" id="blk_output54">
                                                <value name="TEXT">
                                                  <shadow type="text" id="shd55">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get56">
                                                    <field name="VAR" id="var_3">找零</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
