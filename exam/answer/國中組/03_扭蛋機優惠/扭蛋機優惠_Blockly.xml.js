window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">零用錢</variable>
    <variable id="var_2">價錢</variable>
    <variable id="var_3">付費次數</variable>
    <variable id="var_4">免費次數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">零用錢</field>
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
                <field name="VAR" id="var_2">價錢</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_3">付費次數</field>
                    <value name="VALUE">
                      <block type="math_round" id="blk_round10">
                        <field name="OP">ROUNDDOWN</field>
                        <value name="NUM">
                          <shadow type="math_number" id="shd11">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="math_arithmetic" id="blk_arith12">
                            <field name="OP">DIVIDE</field>
                            <value name="A">
                              <shadow type="math_number" id="shd13">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get" id="blk_get14">
                                <field name="VAR" id="var_1">零用錢</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="math_number" id="shd15">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get" id="blk_get16">
                                <field name="VAR" id="var_2">價錢</field>
                              </block>
                            </value>
                          </block>
                        </value>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set17">
                        <field name="VAR" id="var_4">免費次數</field>
                        <value name="VALUE">
                          <block type="math_round" id="blk_round18">
                            <field name="OP">ROUNDDOWN</field>
                            <value name="NUM">
                              <shadow type="math_number" id="shd19">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith20">
                                <field name="OP">DIVIDE</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get22">
                                    <field name="VAR" id="var_3">付費次數</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd23">
                                    <field name="NUM">5</field>
                                  </shadow>
                                </value>
                              </block>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="javascript_data_output" id="blk_output24">
                            <value name="TEXT">
                              <shadow type="text" id="shd25">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="math_arithmetic" id="blk_arith26">
                                <field name="OP">ADD</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd27">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get28">
                                    <field name="VAR" id="var_3">付費次數</field>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd29">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get30">
                                    <field name="VAR" id="var_4">免費次數</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output" id="blk_output31">
                                <value name="TEXT">
                                  <shadow type="text" id="shd32">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="math_modulo" id="blk_mod33">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd34">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get35">
                                        <field name="VAR" id="var_1">零用錢</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd36">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get37">
                                        <field name="VAR" id="var_2">價錢</field>
                                      </block>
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
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
