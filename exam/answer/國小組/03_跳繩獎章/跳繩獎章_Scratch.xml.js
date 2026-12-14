window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">下數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">下數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="controls_if_2_scratch" id="blk_if6">
                <value name="condition">
                  <block type="logic_compare" id="blk_cmp7">
                    <field name="OP">LT</field>
                    <value name="A">
                      <shadow type="text_noquotes" id="shd8">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="variables_get_other" id="blk_get9">
                        <field name="VAR" id="var_1" variabletype="other">下數</field>
                      </block>
                    </value>
                    <value name="B">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">60</field>
                      </shadow>
                    </value>
                  </block>
                </value>
                <statement name="statement_if">
                  <block type="javascript_data_output_scratch" id="blk_output11">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd12">
                        <field name="TEXT">加油章</field>
                      </shadow>
                    </value>
                  </block>
                </statement>
                <statement name="statement_else">
                  <block type="controls_if_2_scratch" id="blk_if13">
                    <value name="condition">
                      <block type="logic_compare" id="blk_cmp14">
                        <field name="OP">LT</field>
                        <value name="A">
                          <shadow type="text_noquotes" id="shd15">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="variables_get_other" id="blk_get16">
                            <field name="VAR" id="var_1" variabletype="other">下數</field>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="text_noquotes" id="shd17">
                            <field name="TEXT">100</field>
                          </shadow>
                        </value>
                      </block>
                    </value>
                    <statement name="statement_if">
                      <block type="javascript_data_output_scratch" id="blk_output18">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd19">
                            <field name="TEXT">銅牌</field>
                          </shadow>
                        </value>
                      </block>
                    </statement>
                    <statement name="statement_else">
                      <block type="controls_if_2_scratch" id="blk_if20">
                        <value name="condition">
                          <block type="logic_compare" id="blk_cmp21">
                            <field name="OP">LT</field>
                            <value name="A">
                              <shadow type="text_noquotes" id="shd22">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get23">
                                <field name="VAR" id="var_1" variabletype="other">下數</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="text_noquotes" id="shd24">
                                <field name="TEXT">140</field>
                              </shadow>
                            </value>
                          </block>
                        </value>
                        <statement name="statement_if">
                          <block type="javascript_data_output_scratch" id="blk_output25">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd26">
                                <field name="TEXT">銀牌</field>
                              </shadow>
                            </value>
                          </block>
                        </statement>
                        <statement name="statement_else">
                          <block type="javascript_data_output_scratch" id="blk_output27">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd28">
                                <field name="TEXT">金牌</field>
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
</xml>
`;
