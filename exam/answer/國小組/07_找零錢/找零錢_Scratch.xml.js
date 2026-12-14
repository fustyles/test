window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">價錢</variable>
    <variable type="other" id="var_2">付的錢</variable>
    <variable type="other" id="var_3">找零</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_1" variabletype="other">價錢</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_2" variabletype="other">付的錢</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set11">
                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="math_arithmetic" id="blk_arith13">
                            <field name="OP">MINUS</field>
                            <value name="A">
                              <shadow type="math_number" id="shd14">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get15">
                                <field name="VAR" id="var_2" variabletype="other">付的錢</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="math_number" id="shd16">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get17">
                                <field name="VAR" id="var_1" variabletype="other">價錢</field>
                              </block>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="javascript_data_output_scratch" id="blk_output18">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd19">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="math_round" id="blk_round20">
                                <field name="OP">ROUNDDOWN</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith22">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd23">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get24">
                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd25">
                                        <field name="NUM">50</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set26">
                                <field name="VAR" id="var_3" variabletype="other">找零</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd27">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="math_modulo" id="blk_mod28">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd29">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get30">
                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd31">
                                        <field name="NUM">50</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output32">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd33">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="math_round" id="blk_round34">
                                        <field name="OP">ROUNDDOWN</field>
                                        <value name="NUM">
                                          <shadow type="math_number" id="shd35">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith36">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd37">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get38">
                                                <field name="VAR" id="var_3" variabletype="other">找零</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd39">
                                                <field name="NUM">10</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set40">
                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd41">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="math_modulo" id="blk_mod42">
                                            <value name="DIVIDEND">
                                              <shadow type="math_number" id="shd43">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get44">
                                                <field name="VAR" id="var_3" variabletype="other">找零</field>
                                              </block>
                                            </value>
                                            <value name="DIVISOR">
                                              <shadow type="math_number" id="shd45">
                                                <field name="NUM">10</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output46">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd47">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="math_round" id="blk_round48">
                                                <field name="OP">ROUNDDOWN</field>
                                                <value name="NUM">
                                                  <shadow type="math_number" id="shd49">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith50">
                                                    <field name="OP">DIVIDE</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd51">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get52">
                                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd53">
                                                        <field name="NUM">5</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="variables_set_other" id="blk_set54">
                                                <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                <value name="VALUE">
                                                  <shadow type="text_noquotes" id="shd55">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="math_modulo" id="blk_mod56">
                                                    <value name="DIVIDEND">
                                                      <shadow type="math_number" id="shd57">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get58">
                                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                      </block>
                                                    </value>
                                                    <value name="DIVISOR">
                                                      <shadow type="math_number" id="shd59">
                                                        <field name="NUM">5</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output_scratch" id="blk_output60">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd61">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get62">
                                                        <field name="VAR" id="var_3" variabletype="other">找零</field>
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
    </next>
  </block>
</xml>
`;
