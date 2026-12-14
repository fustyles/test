window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">本數</variable>
    <variable id="var_2">每箱本數</variable>
    <variable id="var_3">每疊箱數</variable>
    <variable id="var_4">箱數</variable>
    <variable id="var_5">疊數</variable>
    <variable id="var_6">剩下本數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">本數</field>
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
                <field name="VAR" id="var_2">每箱本數</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_input_scratch" id="blk_input9">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set12">
                        <field name="VAR" id="var_3">每疊箱數</field>
                        <value name="VALUE">
                          <block type="javascript_data_input_get_scratch" id="blk_answer11"></block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_4">箱數</field>
                            <value name="VALUE">
                              <block type="math_round" id="blk_round14">
                                <field name="OP">ROUNDDOWN</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd15">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith16">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd17">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get18">
                                        <field name="VAR" id="var_1">本數</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get20">
                                        <field name="VAR" id="var_2">每箱本數</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set21">
                                <field name="VAR" id="var_5">疊數</field>
                                <value name="VALUE">
                                  <block type="math_round" id="blk_round22">
                                    <field name="OP">ROUNDDOWN</field>
                                    <value name="NUM">
                                      <shadow type="math_number" id="shd23">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith24">
                                        <field name="OP">DIVIDE</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd25">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get26">
                                            <field name="VAR" id="var_4">箱數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd27">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get28">
                                            <field name="VAR" id="var_3">每疊箱數</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set29">
                                    <field name="VAR" id="var_6">剩下本數</field>
                                    <value name="VALUE">
                                      <block type="math_modulo" id="blk_mod30">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd31">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get32">
                                            <field name="VAR" id="var_1">本數</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd33">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get34">
                                            <field name="VAR" id="var_2">每箱本數</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output35">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd36">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get37">
                                            <field name="VAR" id="var_4">箱數</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output" id="blk_output38">
                                            <value name="TEXT">
                                              <shadow type="text" id="shd39">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get40">
                                                <field name="VAR" id="var_5">疊數</field>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output" id="blk_output41">
                                                <value name="TEXT">
                                                  <shadow type="text" id="shd42">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get43">
                                                    <field name="VAR" id="var_6">剩下本數</field>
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
