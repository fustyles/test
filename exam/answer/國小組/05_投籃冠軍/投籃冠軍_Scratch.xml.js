window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">人數</variable>
    <variable type="other" id="var_2">最多球數</variable>
    <variable type="other" id="var_3">冠軍人數</variable>
    <variable type="other" id="var_4">最小座號</variable>
    <variable type="other" id="var_5">座號</variable>
    <variable type="other" id="var_6">球數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">人數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="variables_set_other" id="blk_set6">
                <field name="VAR" id="var_2" variabletype="other">最多球數</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">-1</field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set8">
                    <field name="VAR" id="var_3" variabletype="other">冠軍人數</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd9">
                        <field name="TEXT">0</field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set10">
                        <field name="VAR" id="var_4" variabletype="other">最小座號</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd11">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set12">
                            <field name="VAR" id="var_5" variabletype="other">座號</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd13">
                                <field name="TEXT">0</field>
                              </shadow>
                            </value>
                            <next>
                              <block type="controls_repeat_ext_scratch" id="blk_rep14">
                                <value name="TIMES">
                                  <shadow type="math_number" id="shd15">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get16">
                                    <field name="VAR" id="var_1" variabletype="other">人數</field>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="math_change_other" id="blk_chg17">
                                    <field name="VAR" id="var_5" variabletype="other">座號</field>
                                    <value name="DELTA">
                                      <shadow type="math_number" id="shd18">
                                        <field name="NUM">1</field>
                                      </shadow>
                                    </value>
                                    <next>
                                      <block type="javascript_data_input_scratch" id="blk_input19">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd20">
                                            <field name="TEXT"></field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set22">
                                            <field name="VAR" id="var_6" variabletype="other">球數</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd23">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="javascript_data_input_get_scratch" id="blk_answer21"></block>
                                            </value>
                                            <next>
                                              <block type="controls_if_2_scratch" id="blk_if24">
                                                <value name="condition">
                                                  <block type="logic_compare" id="blk_cmp25">
                                                    <field name="OP">GT</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd26">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get27">
                                                        <field name="VAR" id="var_6" variabletype="other">球數</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd28">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get29">
                                                        <field name="VAR" id="var_2" variabletype="other">最多球數</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="statement_if">
                                                  <block type="variables_set_other" id="blk_set30">
                                                    <field name="VAR" id="var_2" variabletype="other">最多球數</field>
                                                    <value name="VALUE">
                                                      <shadow type="text_noquotes" id="shd31">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get32">
                                                        <field name="VAR" id="var_6" variabletype="other">球數</field>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_other" id="blk_set33">
                                                        <field name="VAR" id="var_3" variabletype="other">冠軍人數</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd34">
                                                            <field name="TEXT">1</field>
                                                          </shadow>
                                                        </value>
                                                        <next>
                                                          <block type="variables_set_other" id="blk_set35">
                                                            <field name="VAR" id="var_4" variabletype="other">最小座號</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd36">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get37">
                                                                <field name="VAR" id="var_5" variabletype="other">座號</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </statement>
                                                <statement name="statement_else">
                                                  <block type="controls_if_1_scratch" id="blk_if38">
                                                    <value name="condition">
                                                      <block type="logic_compare" id="blk_cmp39">
                                                        <field name="OP">EQ</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd40">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get41">
                                                            <field name="VAR" id="var_6" variabletype="other">球數</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd42">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get43">
                                                            <field name="VAR" id="var_2" variabletype="other">最多球數</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="statement_if">
                                                      <block type="math_change_other" id="blk_chg44">
                                                        <field name="VAR" id="var_3" variabletype="other">冠軍人數</field>
                                                        <value name="DELTA">
                                                          <shadow type="math_number" id="shd45">
                                                            <field name="NUM">1</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                  </block>
                                                </statement>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </statement>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output46">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd47">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get48">
                                        <field name="VAR" id="var_2" variabletype="other">最多球數</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output_scratch" id="blk_output49">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd50">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get51">
                                            <field name="VAR" id="var_3" variabletype="other">冠軍人數</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output52">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd53">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get54">
                                                <field name="VAR" id="var_4" variabletype="other">最小座號</field>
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
</xml>
`;
