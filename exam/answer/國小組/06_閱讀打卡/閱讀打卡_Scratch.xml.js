window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">天數</variable>
    <variable type="other" id="var_2">成功天數</variable>
    <variable type="other" id="var_3">目前連續</variable>
    <variable type="other" id="var_4">最長連續</variable>
    <variable type="other" id="var_5">頁數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">天數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="variables_set_other" id="blk_set6">
                <field name="VAR" id="var_2" variabletype="other">成功天數</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">0</field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set8">
                    <field name="VAR" id="var_3" variabletype="other">目前連續</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd9">
                        <field name="TEXT">0</field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set10">
                        <field name="VAR" id="var_4" variabletype="other">最長連續</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd11">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="controls_repeat_ext_scratch" id="blk_rep12">
                            <value name="TIMES">
                              <shadow type="math_number" id="shd13">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get14">
                                <field name="VAR" id="var_1" variabletype="other">天數</field>
                              </block>
                            </value>
                            <statement name="DO">
                              <block type="javascript_data_input_scratch" id="blk_input15">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd16">
                                    <field name="TEXT"></field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set18">
                                    <field name="VAR" id="var_5" variabletype="other">頁數</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd19">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="javascript_data_input_get_scratch" id="blk_answer17"></block>
                                    </value>
                                    <next>
                                      <block type="controls_if_2_scratch" id="blk_if20">
                                        <value name="condition">
                                          <block type="logic_compare" id="blk_cmp21">
                                            <field name="OP">GTE</field>
                                            <value name="A">
                                              <shadow type="text_noquotes" id="shd22">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get23">
                                                <field name="VAR" id="var_5" variabletype="other">頁數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="text_noquotes" id="shd24">
                                                <field name="TEXT">20</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                        <statement name="statement_if">
                                          <block type="math_change_other" id="blk_chg25">
                                            <field name="VAR" id="var_2" variabletype="other">成功天數</field>
                                            <value name="DELTA">
                                              <shadow type="math_number" id="shd26">
                                                <field name="NUM">1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="math_change_other" id="blk_chg27">
                                                <field name="VAR" id="var_3" variabletype="other">目前連續</field>
                                                <value name="DELTA">
                                                  <shadow type="math_number" id="shd28">
                                                    <field name="NUM">1</field>
                                                  </shadow>
                                                </value>
                                                <next>
                                                  <block type="controls_if_1_scratch" id="blk_if29">
                                                    <value name="condition">
                                                      <block type="logic_compare" id="blk_cmp30">
                                                        <field name="OP">GT</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd31">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get32">
                                                            <field name="VAR" id="var_3" variabletype="other">目前連續</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd33">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get34">
                                                            <field name="VAR" id="var_4" variabletype="other">最長連續</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="statement_if">
                                                      <block type="variables_set_other" id="blk_set35">
                                                        <field name="VAR" id="var_4" variabletype="other">最長連續</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd36">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get37">
                                                            <field name="VAR" id="var_3" variabletype="other">目前連續</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </statement>
                                        <statement name="statement_else">
                                          <block type="variables_set_other" id="blk_set38">
                                            <field name="VAR" id="var_3" variabletype="other">目前連續</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd39">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </statement>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="javascript_data_output_scratch" id="blk_output40">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd41">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get42">
                                    <field name="VAR" id="var_2" variabletype="other">成功天數</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output43">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd44">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get45">
                                        <field name="VAR" id="var_4" variabletype="other">最長連續</field>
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
</xml>
`;
