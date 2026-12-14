window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">天數</variable>
    <variable type="other" id="var_2">餘數</variable>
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
                <field name="VAR" id="var_2" variabletype="other">餘數</field>
                <value name="VALUE">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT">0</field>
                  </shadow>
                  <block type="math_modulo" id="blk_mod8">
                    <value name="DIVIDEND">
                      <shadow type="math_number" id="shd9">
                        <field name="NUM">0</field>
                      </shadow>
                      <block type="math_arithmetic" id="blk_arith10">
                        <field name="OP">MINUS</field>
                        <value name="A">
                          <shadow type="math_number" id="shd11">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get_other" id="blk_get12">
                            <field name="VAR" id="var_1" variabletype="other">天數</field>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="math_number" id="shd13">
                            <field name="NUM">1</field>
                          </shadow>
                        </value>
                      </block>
                    </value>
                    <value name="DIVISOR">
                      <shadow type="math_number" id="shd14">
                        <field name="NUM">4</field>
                      </shadow>
                    </value>
                  </block>
                </value>
                <next>
                  <block type="controls_if_2_scratch" id="blk_if15">
                    <value name="condition">
                      <block type="logic_compare" id="blk_cmp16">
                        <field name="OP">EQ</field>
                        <value name="A">
                          <shadow type="text_noquotes" id="shd17">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="variables_get_other" id="blk_get18">
                            <field name="VAR" id="var_2" variabletype="other">餘數</field>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="text_noquotes" id="shd19">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                      </block>
                    </value>
                    <statement name="statement_if">
                      <block type="javascript_data_output_scratch" id="blk_output20">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd21">
                            <field name="TEXT">蘋果</field>
                          </shadow>
                        </value>
                      </block>
                    </statement>
                    <statement name="statement_else">
                      <block type="controls_if_2_scratch" id="blk_if22">
                        <value name="condition">
                          <block type="logic_compare" id="blk_cmp23">
                            <field name="OP">EQ</field>
                            <value name="A">
                              <shadow type="text_noquotes" id="shd24">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get25">
                                <field name="VAR" id="var_2" variabletype="other">餘數</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="text_noquotes" id="shd26">
                                <field name="TEXT">1</field>
                              </shadow>
                            </value>
                          </block>
                        </value>
                        <statement name="statement_if">
                          <block type="javascript_data_output_scratch" id="blk_output27">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd28">
                                <field name="TEXT">香蕉</field>
                              </shadow>
                            </value>
                          </block>
                        </statement>
                        <statement name="statement_else">
                          <block type="controls_if_2_scratch" id="blk_if29">
                            <value name="condition">
                              <block type="logic_compare" id="blk_cmp30">
                                <field name="OP">EQ</field>
                                <value name="A">
                                  <shadow type="text_noquotes" id="shd31">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get32">
                                    <field name="VAR" id="var_2" variabletype="other">餘數</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="text_noquotes" id="shd33">
                                    <field name="TEXT">2</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                            <statement name="statement_if">
                              <block type="javascript_data_output_scratch" id="blk_output34">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd35">
                                    <field name="TEXT">芭樂</field>
                                  </shadow>
                                </value>
                              </block>
                            </statement>
                            <statement name="statement_else">
                              <block type="javascript_data_output_scratch" id="blk_output36">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd37">
                                    <field name="TEXT">橘子</field>
                                  </shadow>
                                </value>
                              </block>
                            </statement>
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
    </next>
  </block>
</xml>
`;
