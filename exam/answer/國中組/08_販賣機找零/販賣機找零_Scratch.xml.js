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
                      <block type="controls_if_2_scratch" id="blk_if11">
                        <value name="condition">
                          <block type="logic_compare" id="blk_cmp12">
                            <field name="OP">LT</field>
                            <value name="A">
                              <shadow type="text_noquotes" id="shd13">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get14">
                                <field name="VAR" id="var_2" variabletype="other">付的錢</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get16">
                                <field name="VAR" id="var_1" variabletype="other">價錢</field>
                              </block>
                            </value>
                          </block>
                        </value>
                        <statement name="statement_if">
                          <block type="javascript_data_output_scratch" id="blk_output17">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd18">
                                <field name="TEXT">金額不足</field>
                              </shadow>
                            </value>
                          </block>
                        </statement>
                        <statement name="statement_else">
                          <block type="variables_set_other" id="blk_set19">
                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd20">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith21">
                                <field name="OP">MINUS</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd22">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get23">
                                    <field name="VAR" id="var_2" variabletype="other">付的錢</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd24">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get25">
                                    <field name="VAR" id="var_1" variabletype="other">價錢</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output_scratch" id="blk_output26">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd27">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="math_round" id="blk_round28">
                                    <field name="OP">ROUNDDOWN</field>
                                    <value name="NUM">
                                      <shadow type="math_number" id="shd29">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith30">
                                        <field name="OP">DIVIDE</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd31">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get32">
                                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd33">
                                            <field name="NUM">50</field>
                                          </shadow>
                                        </value>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set34">
                                    <field name="VAR" id="var_3" variabletype="other">找零</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd35">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="math_modulo" id="blk_mod36">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd37">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get38">
                                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd39">
                                            <field name="NUM">50</field>
                                          </shadow>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output_scratch" id="blk_output40">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd41">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="math_round" id="blk_round42">
                                            <field name="OP">ROUNDDOWN</field>
                                            <value name="NUM">
                                              <shadow type="math_number" id="shd43">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="math_arithmetic" id="blk_arith44">
                                                <field name="OP">DIVIDE</field>
                                                <value name="A">
                                                  <shadow type="math_number" id="shd45">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get46">
                                                    <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="math_number" id="shd47">
                                                    <field name="NUM">10</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set48">
                                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd49">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="math_modulo" id="blk_mod50">
                                                <value name="DIVIDEND">
                                                  <shadow type="math_number" id="shd51">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get52">
                                                    <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                  </block>
                                                </value>
                                                <value name="DIVISOR">
                                                  <shadow type="math_number" id="shd53">
                                                    <field name="NUM">10</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output_scratch" id="blk_output54">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd55">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="math_round" id="blk_round56">
                                                    <field name="OP">ROUNDDOWN</field>
                                                    <value name="NUM">
                                                      <shadow type="math_number" id="shd57">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith58">
                                                        <field name="OP">DIVIDE</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd59">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get60">
                                                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd61">
                                                            <field name="NUM">5</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="variables_set_other" id="blk_set62">
                                                    <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                    <value name="VALUE">
                                                      <shadow type="text_noquotes" id="shd63">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="math_modulo" id="blk_mod64">
                                                        <value name="DIVIDEND">
                                                          <shadow type="math_number" id="shd65">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get66">
                                                            <field name="VAR" id="var_3" variabletype="other">找零</field>
                                                          </block>
                                                        </value>
                                                        <value name="DIVISOR">
                                                          <shadow type="math_number" id="shd67">
                                                            <field name="NUM">5</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="javascript_data_output_scratch" id="blk_output68">
                                                        <value name="TEXT">
                                                          <shadow type="text_noquotes" id="shd69">
                                                            <field name="TEXT"></field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get70">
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
                        </statement>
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
