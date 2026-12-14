window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">今天星期</variable>
    <variable id="var_2">天數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">今天星期</field>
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
                <field name="VAR" id="var_2">天數</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_output" id="blk_output9">
                    <value name="TEXT">
                      <shadow type="text" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                      <block type="math_arithmetic" id="blk_arith11">
                        <field name="OP">ADD</field>
                        <value name="A">
                          <shadow type="math_number" id="shd12">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="math_modulo" id="blk_mod13">
                            <value name="DIVIDEND">
                              <shadow type="math_number" id="shd14">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith15">
                                <field name="OP">ADD</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd16">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith17">
                                    <field name="OP">MINUS</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd18">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get19">
                                        <field name="VAR" id="var_1">今天星期</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd20">
                                        <field name="NUM">1</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get22">
                                    <field name="VAR" id="var_2">天數</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <value name="DIVISOR">
                              <shadow type="math_number" id="shd23">
                                <field name="NUM">7</field>
                              </shadow>
                            </value>
                          </block>
                        </value>
                        <value name="B">
                          <shadow type="math_number" id="shd24">
                            <field name="NUM">1</field>
                          </shadow>
                        </value>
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
</xml>
`;
